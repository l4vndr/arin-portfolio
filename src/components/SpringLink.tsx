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

    const enter = () => setTarget(1);
    const leave = (event: PointerEvent | FocusEvent) => {
      const relatedTarget = event.relatedTarget;
      if (relatedTarget instanceof Node && link.contains(relatedTarget)) return;
      setTarget(0);
    };

    link.addEventListener('pointerenter', enter);
    link.addEventListener('pointerleave', leave);
    link.addEventListener('focusin', enter);
    link.addEventListener('focusout', leave);

    return () => {
      link.removeEventListener('pointerenter', enter);
      link.removeEventListener('pointerleave', leave);
      link.removeEventListener('focusin', enter);
      link.removeEventListener('focusout', leave);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [translateX, translateY]);

  return <a {...props} ref={ref} />;
}
