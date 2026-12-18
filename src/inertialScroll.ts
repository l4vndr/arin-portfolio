const DAMPING = 8;
const STOP_THRESHOLD_PX = 0.5;
const MAX_FRAME_DELTA_S = 0.064;
const EXTERNAL_SCROLL_TOLERANCE_PX = 2;
const INERTIAL_CLASS = 'is-inertial-scroll';

interface ScrollToOptions {
  immediate?: boolean;
}

class InertialScrollController {
  private isMounted = false;
  private prefersReducedMotion = false;
  private currentY = 0;
  private targetY = 0;
  private expectedScrollY = 0;
  private rafId: number | null = null;
  private lastFrameTime: number | null = null;
  private motionQuery: MediaQueryList | null = null;

  mount(): () => void {
    if (this.isMounted || typeof window === 'undefined') {
      return () => {};
    }

    this.isMounted = true;
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = this.motionQuery.matches;

    const y = window.scrollY;
    this.currentY = y;
    this.targetY = y;
    this.expectedScrollY = y;

    this.syncRootClass();

    window.addEventListener('wheel', this.onWheel, {passive: false});
    window.addEventListener('scroll', this.onScroll, {passive: true});
    window.addEventListener('resize', this.onResize, {passive: true});
    this.motionQuery.addEventListener('change', this.onMotionChange);

    return () => {
      this.unmount();
    };
  }

  scrollTo(top: number, options: ScrollToOptions = {}): void {
    const clampedTarget = this.clampScroll(top);

    if (!this.isMounted) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: clampedTarget,
        behavior: options.immediate || reducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    if (options.immediate || this.prefersReducedMotion) {
      this.stopLoop();
      this.currentY = clampedTarget;
      this.targetY = clampedTarget;
      window.scrollTo({top: clampedTarget, behavior: 'instant'});
      this.expectedScrollY = window.scrollY;
      return;
    }

    if (this.rafId === null) {
      this.currentY = window.scrollY;
    }

    this.targetY = clampedTarget;

    if (Math.abs(this.targetY - this.currentY) <= STOP_THRESHOLD_PX) {
      this.stopLoop();
      this.currentY = this.targetY;
      this.applyScroll(this.currentY);
      return;
    }

    this.startLoop();
  }

  private unmount(): void {
    if (!this.isMounted) return;
    this.isMounted = false;
    this.stopLoop();

    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    this.motionQuery?.removeEventListener('change', this.onMotionChange);
    this.motionQuery = null;

    document.documentElement.classList.remove(INERTIAL_CLASS);
  }

  private syncRootClass(): void {
    document.documentElement.classList.toggle(
      INERTIAL_CLASS,
      this.isMounted && !this.prefersReducedMotion,
    );
  }

  private getMaxScroll(): number {
    return Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
  }

  private clampScroll(value: number): number {
    return Math.max(0, Math.min(this.getMaxScroll(), value));
  }

  private applyScroll(y: number): void {
    window.scrollTo({top: y, behavior: 'instant'});
    this.expectedScrollY = window.scrollY;
  }

  private startLoop(): void {
    if (this.rafId !== null) return;
    this.lastFrameTime = null;
    this.rafId = requestAnimationFrame(this.step);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastFrameTime = null;
  }

  private readonly step: FrameRequestCallback = now => {
    const dt =
      this.lastFrameTime === null
        ? 1 / 60
        : Math.max(
            0,
            Math.min((now - this.lastFrameTime) / 1000, MAX_FRAME_DELTA_S),
          );
    this.lastFrameTime = now;

    this.targetY = this.clampScroll(this.targetY);
    const remaining = this.targetY - this.currentY;

    if (Math.abs(remaining) <= STOP_THRESHOLD_PX) {
      this.currentY = this.targetY;
      this.applyScroll(this.currentY);
      this.rafId = null;
      this.lastFrameTime = null;
      return;
    }

    const factor = 1 - Math.exp(-DAMPING * dt);
    this.currentY += remaining * factor;
    this.applyScroll(this.currentY);

    this.rafId = requestAnimationFrame(this.step);
  };

  private readonly onWheel = (event: WheelEvent): void => {
    if (this.prefersReducedMotion) return;
    if (event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && event.deltaY === 0) {
      return;
    }

    const deltaY = normalizeWheelDeltaY(event);
    if (deltaY === 0) return;
    if (hasScrollableTarget(event, deltaY)) return;

    if (this.getMaxScroll() <= 0) return;

    if (this.rafId === null) {
      this.currentY = window.scrollY;
      this.targetY = window.scrollY;
    }

    const nextTarget = this.clampScroll(this.targetY + deltaY);
    if (
      nextTarget === this.targetY &&
      Math.abs(this.targetY - this.currentY) <= STOP_THRESHOLD_PX
    ) {
      return;
    }

    event.preventDefault();
    this.targetY = nextTarget;
    this.startLoop();
  };

  private readonly onScroll = (): void => {
    const actualY = window.scrollY;
    if (
      this.rafId !== null &&
      Math.abs(actualY - this.expectedScrollY) <= EXTERNAL_SCROLL_TOLERANCE_PX
    ) {
      return;
    }

    this.stopLoop();
    this.currentY = actualY;
    this.targetY = actualY;
    this.expectedScrollY = actualY;
  };

  private readonly onResize = (): void => {
    if (this.rafId === null) {
      const y = window.scrollY;
      this.currentY = y;
      this.targetY = y;
      this.expectedScrollY = y;
      return;
    }

    this.targetY = this.clampScroll(this.targetY);
  };

  private readonly onMotionChange = (event: MediaQueryListEvent): void => {
    this.prefersReducedMotion = event.matches;
    this.syncRootClass();

    if (this.prefersReducedMotion && this.rafId !== null) {
      this.stopLoop();
      this.targetY = this.clampScroll(this.targetY);
      this.currentY = this.targetY;
      window.scrollTo({top: this.targetY, behavior: 'auto'});
      this.expectedScrollY = window.scrollY;
    }
  };
}

function normalizeWheelDeltaY(event: WheelEvent): number {
  let delta = event.deltaY;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    const rootFontSize =
      Number.parseFloat(getComputedStyle(document.documentElement).fontSize) ||
      16;
    delta *= rootFontSize;
  } else if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    delta *= window.innerHeight;
  }
  return delta;
}

function canScrollElement(element: Element, deltaY: number): boolean {
  const {overflowY} = getComputedStyle(element);
  if (overflowY !== 'auto' && overflowY !== 'scroll' && overflowY !== 'overlay') {
    return false;
  }
  if (element.scrollHeight <= element.clientHeight + 1) {
    return false;
  }
  if (deltaY < 0) return element.scrollTop > 0;
  if (deltaY > 0) {
    return element.scrollTop + element.clientHeight < element.scrollHeight - 1;
  }
  return false;
}

function hasScrollableTarget(event: WheelEvent, deltaY: number): boolean {
  const path = event.composedPath();
  for (const node of path) {
    if (!(node instanceof Element)) continue;
    if (node === document.documentElement || node === document.body) break;
    if (canScrollElement(node, deltaY)) return true;
  }
  return false;
}

export const inertialScroll = new InertialScrollController();
