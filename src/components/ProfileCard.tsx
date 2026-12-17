import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Text} from '@astryxdesign/core/Text';
import {FeatherIcon, type FeatherIconName} from './FeatherIcon';
import {profile} from '../data/site';

interface ProfileAction {
  label: string;
  href: string;
  icon: FeatherIconName;
  isExternal?: boolean;
}

const actions: ProfileAction[] = [
  {label: 'Resume', href: profile.links.resume, icon: 'file-text', isExternal: true},
  {label: 'GitHub', href: profile.links.github, icon: 'github', isExternal: true},
  {
    label: 'LinkedIn',
    href: profile.links.linkedin,
    icon: 'linkedin',
    isExternal: true,
  },
  {label: 'Email', href: profile.links.email, icon: 'mail'},
];

export function ProfileCard() {
  return (
    <Card className="profile-card">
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
            icon={
              <FeatherIcon
                name={action.icon}
                className="profile-card__icon"
                isMask
              />
            }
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
