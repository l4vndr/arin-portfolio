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
 * Fades a below-the-fold block in once as it scrolls into view and keeps it
 * visible afterwards. Anything already in the first viewport is shown
 * immediately, and reduced-motion users skip the effect entirely.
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
    const rect = element.getBoundingClientRect();
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    const isInFirstViewport =
      rect.top < viewportHeight * 0.94 && rect.bottom > 0;

    if (prefersReducedMotion || isInFirstViewport) {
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
      {threshold: 0.08, rootMargin: '0px 0px -6% 0px'},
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
