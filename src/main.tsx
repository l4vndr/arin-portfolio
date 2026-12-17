import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import {Theme} from '@astryxdesign/core/theme';

import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource-variable/inter/wght.css';
import 'maplibre-gl/dist/maplibre-gl.css';

import {themes, defaultThemeSlug, themeModes} from './astryx-themes.js';
import App from './App';
import './styles/app.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root was not found');
}

const activeTheme =
  themes[defaultThemeSlug as keyof typeof themes] ?? themes.neutral;
const activeMode =
  (themeModes as Record<string, 'light' | 'dark' | 'system'>)[
    defaultThemeSlug
  ] ?? 'dark';

createRoot(rootElement).render(
  <StrictMode>
    <Theme theme={activeTheme} mode={activeMode}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Theme>
  </StrictMode>,
);
