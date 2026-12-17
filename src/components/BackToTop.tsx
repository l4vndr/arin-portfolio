import {useEffect, useState} from 'react';
import {IconButton} from '@astryxdesign/core/IconButton';
import {FeatherIcon} from './FeatherIcon';

const SHOW_AFTER_PX = 320;

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > SHOW_AFTER_PX);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, {passive: true});
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!isVisible) {
    return null;
  }

  function handleClick() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <IconButton
      className="back-to-top"
      label="Back to top"
      tooltip="Back to top"
      icon={<FeatherIcon name="arrow-up" className="back-to-top__icon" isMask />}
      variant="secondary"
      size="lg"
      elevation="high"
      onClick={handleClick}
    />
  );
}
