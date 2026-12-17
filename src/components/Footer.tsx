import {Stack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {profile} from '../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <Stack className="site-footer__inner" gap={0}>
        <Text as="p" className="site-footer__wordmark" aria-hidden="true">
          {profile.name.split(' ')[0]}
        </Text>
      </Stack>
    </footer>
  );
}
