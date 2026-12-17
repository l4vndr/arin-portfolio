import {Text} from '@astryxdesign/core/Text';
import {profile} from '../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <Text as="p" className="site-footer__text">
        {profile.footer}
      </Text>
    </footer>
  );
}
