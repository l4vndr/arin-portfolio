import type {ReactNode} from 'react';
import {Stack} from '@astryxdesign/core/Stack';
import {BackToTop} from './BackToTop';
import {Footer} from './Footer';
import {Nav} from './Nav';
import {ProfileCard} from './ProfileCard';

interface ShellProps {
  children: ReactNode;
}

export function Shell({children}: ShellProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Nav />
      <main className="shell" id="main-content" tabIndex={-1}>
        <aside className="shell__aside" aria-label="Profile">
          <ProfileCard />
        </aside>
        <Stack className="shell__content" gap={0}>
          {children}
        </Stack>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
