import {
  createElement,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from 'react';

type RevealProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<'section'>, 'as' | 'className' | 'children'>;

/**
 * Fades and slides a section in once it is at least half visible, then keeps
 * it visible afterwards. Reduced-motion users skip the effect entirely.
 */
export function Reveal({
  as = 'section',
  className = '',
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      element.classList.add('reveal--visible');
      return;
    }

    element.classList.add('reveal--pending');

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('reveal--visible');
            observer.disconnect();
          }
        }
      },
      {threshold: 0.5},
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ...rest,
      ref,
      className: `reveal ${className}`.trim(),
    },
    children,
  );
}
