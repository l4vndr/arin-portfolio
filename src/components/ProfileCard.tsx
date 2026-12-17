import type {ComponentType, SVGProps} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Text} from '@astryxdesign/core/Text';
import {FileText, Mail} from 'lucide-react';
import {GithubIcon, LinkedinIcon} from './icons';
import {profile} from '../data/site';

interface ProfileAction {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  isExternal?: boolean;
}

const actions: ProfileAction[] = [
  {label: 'Resume', href: profile.links.resume, icon: FileText},
  {label: 'GitHub', href: profile.links.github, icon: GithubIcon, isExternal: true},
  {
    label: 'LinkedIn',
    href: profile.links.linkedin,
    icon: LinkedinIcon,
    isExternal: true,
  },
  {label: 'Email', href: profile.links.email, icon: Mail},
];

const FLAME_PATH =
  'M10.94 15.39A2.5 2.5 0 0 0 13.5 12.9c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.44 2.49z';

export function ProfileCard() {
  return (
    <Card className="profile-card">
      <svg
        className="profile-card__arc-top"
        viewBox="0 0 344 100"
        aria-hidden="true"
        focusable="false">
        <path
          d="M 0 22.2 A 96.7 96.7 0 0 0 187 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeDasharray="6.5 9"
          strokeLinecap="round"
        />
      </svg>

      <img
        className="profile-card__photo"
        src="/assets/optimized/headshot.webp"
        alt="Arin Kumar smiling in a black shirt against an orange background"
        width={900}
        height={900}
        decoding="async"
      />

      <Heading level={2} className="profile-card__name">
        {profile.name}
      </Heading>

      <svg
        className="profile-card__flame"
        viewBox="0 0 344 108"
        aria-hidden="true"
        focusable="false">
        <path
          d="M 0 103.1 A 114.3 114.3 0 0 0 117.5 36.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeDasharray="6.5 9"
          strokeLinecap="round"
        />
        <circle cx="117.5" cy="36.5" r="17.5" fill="currentColor" />
        <path
          className="profile-card__flame-icon"
          d={FLAME_PATH}
          transform="translate(102.4 21.4) scale(0.86)"
        />
      </svg>

      <Text as="p" className="profile-card__bio">
        {profile.cardBio}
      </Text>

      <nav className="profile-card__actions" aria-label="Profile links">
        {actions.map(action => (
          <IconButton
            key={action.label}
            className="profile-card__action"
            label={action.label}
            tooltip={action.label}
            icon={<action.icon />}
            variant="ghost"
            size="md"
            href={action.href}
            {...(action.isExternal
              ? {target: '_blank', rel: 'noopener noreferrer'}
              : {})}
          />
        ))}
      </nav>
    </Card>
  );
}
