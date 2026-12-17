import {Heading} from '@astryxdesign/core/Heading';

interface SectionHeadingProps {
  lines: readonly [string, string];
  level?: 1 | 2;
  id?: string;
}

export function SectionHeading({
  lines,
  level = 2,
  id,
}: SectionHeadingProps) {
  return (
    <Heading level={level} id={id} className="display-heading">
      {lines[0]}
      <br />
      {lines[1]}
    </Heading>
  );
}
