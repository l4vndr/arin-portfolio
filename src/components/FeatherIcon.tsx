import type {CSSProperties} from 'react';

export type FeatherIconName =
  | 'arrow-up'
  | 'arrow-up-right'
  | 'external-link'
  | 'file-text'
  | 'folder'
  | 'github'
  | 'home'
  | 'linkedin'
  | 'mail'
  | 'tool';

interface FeatherIconProps {
  name: FeatherIconName;
  className?: string;
  isMask?: boolean;
}

type MaskStyle = CSSProperties & {
  '--feather-icon-mask': string;
};

export function FeatherIcon({
  name,
  className,
  isMask = false,
}: FeatherIconProps) {
  const src = `/assets/icons/feather/${name}.svg`;

  if (isMask) {
    return (
      <i
        className={className}
        style={{'--feather-icon-mask': `url("${src}")`} as MaskStyle}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}
