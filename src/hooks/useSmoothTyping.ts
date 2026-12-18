import {useEffect, useRef, type RefObject} from 'react';

const CARET_DAMPING = 26;
const STOP_THRESHOLD_PX = 0.15;
const MAX_FRAME_DELTA_S = 0.05;
const IDLE_BLINK_DELAY_MS = 500;

const ACTIVE_CLASS = 'is-caret-active';
const IDLE_CLASS = 'is-caret-idle';

const MIRROR_STYLE_PROPS = [
  'boxSizing',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'fontStyle',
  'fontVariant',
  'fontStretch',
  'letterSpacing',
  'wordSpacing',
  'textTransform',
  'textIndent',
  'textAlign',
  'direction',
  'lineHeight',
  'tabSize',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
] as const;

interface CaretMeasurement {
  x: number;
  y: number;
  height: number;
  hasSelection: boolean;
}

function createMirrorElement(): HTMLDivElement {
  const mirror = document.createElement('div');
  mirror.setAttribute('aria-hidden', 'true');
  Object.assign(mirror.style, {
    position: 'fixed',
    top: '-9999px',
    left: '-9999px',
    visibility: 'hidden',
    pointerEvents: 'none',
    contain: 'layout style',
    borderWidth: '0px',
    borderStyle: 'none',
    margin: '0px',
    overflow: 'hidden',
  });
  document.body.appendChild(mirror);
  return mirror;
}

function measureCaret(
  field: HTMLInputElement | HTMLTextAreaElement,
  control: HTMLElement,
  mirror: HTMLDivElement,
): CaretMeasurement | null {
  const selectionStart = field.selectionStart;
  const selectionEnd = field.selectionEnd;
  if (selectionStart === null || selectionEnd === null) {
    return null;
  }

  const hasSelection = selectionStart !== selectionEnd;
  const caretIndex =
    field.selectionDirection === 'backward' ? selectionStart : selectionEnd;

  const computed = getComputedStyle(field);
  for (const prop of MIRROR_STYLE_PROPS) {
    mirror.style[prop] = computed[prop];
  }

  const isTextArea = field instanceof HTMLTextAreaElement;
  mirror.style.width = `${field.clientWidth}px`;
  mirror.style.whiteSpace = isTextArea ? 'pre-wrap' : 'pre';
  mirror.style.wordWrap = isTextArea ? 'break-word' : 'normal';
  mirror.style.overflowWrap = isTextArea ? 'break-word' : 'normal';

  const value = field.value;
  const beforeText = value.slice(0, caretIndex);
  const afterText = value.slice(caretIndex);

  const marker = document.createElement('span');
  // Word joiner keeps zero width without introducing line-break opportunities.
  marker.textContent = '\u2060';

  mirror.replaceChildren(
    document.createTextNode(beforeText),
    marker,
    document.createTextNode(afterText),
  );

  const mirrorRect = mirror.getBoundingClientRect();
  const markerRect = marker.getBoundingClientRect();
  const fieldRect = field.getBoundingClientRect();
  const controlRect = control.getBoundingClientRect();

  const fontSizePx = Number.parseFloat(computed.fontSize) || 14;
  const lineHeightPx = Number.parseFloat(computed.lineHeight);
  const resolvedLineHeight = Number.isFinite(lineHeightPx)
    ? lineHeightPx
    : fontSizePx * 1.35;
  const caretHeight = Math.min(resolvedLineHeight, fontSizePx * 1.35);

  const offsetX = fieldRect.left - controlRect.left;
  const offsetY = fieldRect.top - controlRect.top;

  const rawX = offsetX + (markerRect.left - mirrorRect.left) - field.scrollLeft;
  const rawY = isTextArea
    ? offsetY +
      (markerRect.top - mirrorRect.top) +
      (markerRect.height - caretHeight) / 2 -
      field.scrollTop
    : offsetY + (field.clientHeight - caretHeight) / 2;

  const padLeft = Number.parseFloat(computed.paddingLeft) || 0;
  const padRight = Number.parseFloat(computed.paddingRight) || 0;
  const padTop = Number.parseFloat(computed.paddingTop) || 0;
  const padBottom = Number.parseFloat(computed.paddingBottom) || 0;

  const minX = offsetX + padLeft;
  const maxX = Math.max(minX, offsetX + field.clientWidth - padRight - 2);
  const minY = offsetY + padTop;
  const maxY = Math.max(
    minY,
    offsetY + field.clientHeight - padBottom - caretHeight,
  );

  return {
    x: Math.max(minX, Math.min(maxX, rawX)),
    y: Math.max(minY, Math.min(maxY, rawY)),
    height: caretHeight,
    hasSelection,
  };
}

/**
 * Adds a smooth-gliding custom caret overlay inside an Astryx TextInput or
 * TextArea control wrapper while keeping native input behavior and selection.
 */
export function useSmoothTyping<
  T extends HTMLInputElement | HTMLTextAreaElement,
>(value: string): RefObject<T | null> {
  const fieldRef = useRef<T | null>(null);
  const syncAfterValueRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const field = fieldRef.current;
    const control = field?.parentElement;
    if (!field || !control) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;
    let isFocused = document.activeElement === field;
    let hasPlacedCaret = false;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    let rafId: number | null = null;
    let lastFrameTime: number | null = null;
    let idleTimerId: number | null = null;
    let mirror: HTMLDivElement | null = null;

    const paint = (x: number, y: number, opacity: number) => {
      control.style.setProperty('--caret-x', `${x}px`);
      control.style.setProperty('--caret-y', `${y}px`);
      control.style.setProperty('--caret-opacity', `${opacity}`);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameTime = null;
    };

    const clearIdleTimer = () => {
      if (idleTimerId !== null) {
        window.clearTimeout(idleTimerId);
        idleTimerId = null;
      }
    };

    const restartIdleBlink = () => {
      control.classList.remove(IDLE_CLASS);
      clearIdleTimer();
      idleTimerId = window.setTimeout(() => {
        idleTimerId = null;
        if (isFocused && !prefersReducedMotion) {
          control.classList.add(IDLE_CLASS);
        }
      }, IDLE_BLINK_DELAY_MS);
    };

    const hideCaret = () => {
      stopLoop();
      clearIdleTimer();
      hasPlacedCaret = false;
      control.classList.remove(ACTIVE_CLASS, IDLE_CLASS);
      control.style.setProperty('--caret-opacity', '0');
    };

    const step: FrameRequestCallback = now => {
      const dt =
        lastFrameTime === null
          ? 1 / 60
          : Math.max(
              0,
              Math.min((now - lastFrameTime) / 1000, MAX_FRAME_DELTA_S),
            );
      lastFrameTime = now;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.hypot(dx, dy) <= STOP_THRESHOLD_PX) {
        currentX = targetX;
        currentY = targetY;
        paint(currentX, currentY, 1);
        rafId = null;
        lastFrameTime = null;
        return;
      }

      const factor = 1 - Math.exp(-CARET_DAMPING * dt);
      currentX += dx * factor;
      currentY += dy * factor;
      paint(currentX, currentY, 1);

      rafId = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastFrameTime = null;
      rafId = requestAnimationFrame(step);
    };

    const updateTarget = ({
      snap = false,
      restartBlink = true,
    }: {
      snap?: boolean;
      restartBlink?: boolean;
    } = {}) => {
      const isReadOnlyOrDisabled =
        field.readOnly ||
        field.disabled ||
        field.getAttribute('aria-disabled') === 'true';

      if (prefersReducedMotion || !isFocused || isReadOnlyOrDisabled) {
        hideCaret();
        return;
      }

      if (!mirror) {
        mirror = createMirrorElement();
      }

      const measurement = measureCaret(field, control, mirror);
      if (!measurement) {
        hideCaret();
        return;
      }

      control.classList.add(ACTIVE_CLASS);
      control.style.setProperty('--caret-height', `${measurement.height}px`);

      if (measurement.hasSelection) {
        stopLoop();
        clearIdleTimer();
        control.classList.remove(IDLE_CLASS);
        targetX = measurement.x;
        targetY = measurement.y;
        currentX = targetX;
        currentY = targetY;
        paint(currentX, currentY, 0);
        return;
      }

      targetX = measurement.x;
      targetY = measurement.y;

      if (snap || !hasPlacedCaret) {
        hasPlacedCaret = true;
        stopLoop();
        currentX = targetX;
        currentY = targetY;
        paint(currentX, currentY, 1);
      } else {
        paint(currentX, currentY, 1);
        startLoop();
      }

      if (restartBlink) {
        restartIdleBlink();
      }
    };

    syncAfterValueRef.current = () => {
      if (isFocused) {
        updateTarget({snap: false, restartBlink: true});
      }
    };

    const onFocus = () => {
      isFocused = true;
      updateTarget({snap: true, restartBlink: true});
    };

    const onBlur = () => {
      isFocused = false;
      hideCaret();
    };

    const onInput = () => {
      updateTarget({snap: false, restartBlink: true});
    };

    const onSelectionChange = () => {
      if (document.activeElement !== field) return;
      updateTarget({snap: false, restartBlink: true});
    };

    const onFieldScroll = () => {
      if (!isFocused) return;
      updateTarget({snap: true, restartBlink: false});
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        hideCaret();
      } else if (isFocused) {
        updateTarget({snap: true, restartBlink: true});
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      if (isFocused) {
        updateTarget({snap: true, restartBlink: false});
      }
    });
    resizeObserver.observe(field);

    field.addEventListener('focus', onFocus);
    field.addEventListener('blur', onBlur);
    field.addEventListener('input', onInput);
    field.addEventListener('scroll', onFieldScroll, {passive: true});
    document.addEventListener('selectionchange', onSelectionChange);
    motionQuery.addEventListener('change', onMotionChange);

    if (isFocused) {
      updateTarget({snap: true, restartBlink: true});
    }

    return () => {
      syncAfterValueRef.current = null;
      hideCaret();
      resizeObserver.disconnect();
      field.removeEventListener('focus', onFocus);
      field.removeEventListener('blur', onBlur);
      field.removeEventListener('input', onInput);
      field.removeEventListener('scroll', onFieldScroll);
      document.removeEventListener('selectionchange', onSelectionChange);
      motionQuery.removeEventListener('change', onMotionChange);
      mirror?.remove();
      mirror = null;
    };
  }, []);

  useEffect(() => {
    syncAfterValueRef.current?.();
  }, [value]);

  return fieldRef;
}
