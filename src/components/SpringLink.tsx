import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
} from 'react';

interface SpringLinkProps extends ComponentPropsWithoutRef<'a'> {
  translateX?: number;
  translateY?: number;
}

const STIFFNESS = 500;
const DAMPING = 60;
const MASS = 1;
const SLOW_ROOT =
  (-DAMPING + Math.sqrt(DAMPING ** 2 - 4 * MASS * STIFFNESS)) /
  (2 * MASS);
const FAST_ROOT =
  (-DAMPING - Math.sqrt(DAMPING ** 2 - 4 * MASS * STIFFNESS)) /
  (2 * MASS);

// Shared touch-highlight coordinator for non-hover/mobile viewports so all
// SpringLink cards share one set of document/window listeners.
let touchUsers = 0;
let activeTouchLink: HTMLAnchorElement | null = null;
let teardownTouchListeners: (() => void) | null = null;

function setActiveTouchLink(next: HTMLAnchorElement | null) {
  if (activeTouchLink === next) return;
  activeTouchLink?.classList.remove('is-active');
  activeTouchLink = next;
  activeTouchLink?.classList.add('is-active');
}

function retainTouchHighlight(link: HTMLAnchorElement) {
  if (touchUsers === 0) {
    let downX = 0;
    let downY = 0;
    let moved = false;
    let pressedLink: HTMLAnchorElement | null = null;
    let holdTimer: number | null = null;

    const clearHoldTimer = () => {
      if (holdTimer !== null) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
    };

    const onDown = (event: PointerEvent) => {
      downX = event.clientX;
      downY = event.clientY;
      moved = false;
      pressedLink =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('.spring-link')
          : null;
      clearHoldTimer();
      if (pressedLink) {
        const target = pressedLink;
        holdTimer = window.setTimeout(() => {
          holdTimer = null;
          if (!moved) setActiveTouchLink(target);
        }, 80);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (Math.hypot(event.clientX - downX, event.clientY - downY) > 6) {
        moved = true;
        clearHoldTimer();
      }
    };

    const onScroll = () => {
      moved = true;
      clearHoldTimer();
    };

    const onCommit = () => {
      clearHoldTimer();
      if (!moved) setActiveTouchLink(pressedLink);
    };

    document.addEventListener('pointerdown', onDown, {passive: true});
    document.addEventListener('pointermove', onMove, {passive: true});
    document.addEventListener('pointerup', onCommit, {passive: true});
    document.addEventListener('pointercancel', clearHoldTimer, {passive: true});
    document.addEventListener('contextmenu', onCommit, {passive: true});
    window.addEventListener('scroll', onScroll, {passive: true});

    teardownTouchListeners = () => {
      clearHoldTimer();
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onCommit);
      document.removeEventListener('pointercancel', clearHoldTimer);
      document.removeEventListener('contextmenu', onCommit);
      window.removeEventListener('scroll', onScroll);
      teardownTouchListeners = null;
    };
  }

  touchUsers += 1;

  return () => {
    if (activeTouchLink === link) setActiveTouchLink(null);
    touchUsers -= 1;
    if (touchUsers === 0) teardownTouchListeners?.();
  };
}

export function SpringLink({
  translateX = 0,
  translateY = 0,
  ...props
}: SpringLinkProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const link = ref.current;
    if (!link) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let target = 0;
    let position = 0;
    let velocity = 0;
    let origin = 0;
    let initialVelocity = 0;
    let startedAt: number | null = null;
    let frame: number | null = null;

    const paint = (value: number) => {
      const progress = Math.max(0, Math.min(1, value));
      link.style.setProperty('--hover-progress', `${progress}`);
      link.style.setProperty('--spring-x', `${translateX * progress}px`);
      link.style.setProperty('--spring-y', `${translateY * progress}px`);
    };

    const evaluate = (time: number) => {
      if (startedAt === null) return {position, velocity};

      const elapsed = (time - startedAt) / 1000;
      const displacement = origin - target;
      const slowCoefficient =
        (FAST_ROOT * displacement + initialVelocity) /
        (FAST_ROOT - SLOW_ROOT);
      const fastCoefficient = displacement - slowCoefficient;
      const slowMotion = slowCoefficient * Math.exp(SLOW_ROOT * elapsed);
      const fastMotion = fastCoefficient * Math.exp(FAST_ROOT * elapsed);

      return {
        position: target + slowMotion + fastMotion,
        velocity:
          SLOW_ROOT * slowMotion + FAST_ROOT * fastMotion,
      };
    };

    const animate: FrameRequestCallback = time => {
      const current = evaluate(time);
      position = current.position;
      velocity = current.velocity;
      paint(position);

      if (Math.abs(position - target) < 0.001 && Math.abs(velocity) < 0.01) {
        position = target;
        velocity = 0;
        startedAt = null;
        frame = null;
        paint(target);
        return;
      }

      frame = requestAnimationFrame(animate);
    };

    const setTarget = (nextTarget: number) => {
      if (nextTarget === target) return;

      const now = performance.now();
      const current = evaluate(now);
      position = current.position;
      velocity = current.velocity;
      target = nextTarget;

      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;

      if (reducedMotion.matches) {
        position = target;
        velocity = 0;
        startedAt = null;
        paint(target);
        return;
      }

      origin = position;
      initialVelocity = velocity;
      startedAt = now;
      frame = requestAnimationFrame(animate);
    };

    const canHover = () =>
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth >= 1080;

    if (!canHover()) return retainTouchHighlight(link);

    const enter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !canHover()) return;
      setTarget(1);
    };

    const focusIn = () => {
      if (link.matches(':focus-visible')) setTarget(1);
    };

    const leave = (event: PointerEvent | FocusEvent) => {
      const relatedTarget = event.relatedTarget;
      if (relatedTarget instanceof Node && link.contains(relatedTarget)) return;
      setTarget(0);
    };

    link.addEventListener('pointerenter', enter);
    link.addEventListener('pointerleave', leave);
    link.addEventListener('focusin', focusIn);
    link.addEventListener('focusout', leave);

    return () => {
      link.removeEventListener('pointerenter', enter);
      link.removeEventListener('pointerleave', leave);
      link.removeEventListener('focusin', focusIn);
      link.removeEventListener('focusout', leave);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [translateX, translateY]);

  return <a {...props} ref={ref} />;
}
