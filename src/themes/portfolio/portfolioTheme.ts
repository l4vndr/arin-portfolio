import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * Portfolio is dark-only: the reference design has a single near-black
 * surface, an orange accent, and a white profile card.
 */
export const colorModes = ['dark'] as const;

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,

  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {
      family: 'Inter Variable',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
    heading: {
      family: 'Inter Variable',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      weight: '900',
      weights: {1: '900', 2: '900', 3: '900', 4: '900'},
    },
    code: {
      family: 'ui-monospace',
      fallbacks:
        '"SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
  },

  radius: {base: 8, multiplier: 1},

  motion: {fast: 260, medium: 430, slow: 850, ratio: 0.75},

  tokens: {
    '--color-accent': '#F46C38',
    '--color-accent-muted': 'rgba(244, 108, 56, 0.16)',
    '--color-on-accent': '#FFFFFF',
    '--color-neutral': 'rgba(255, 255, 255, 0.10)',

    '--color-background-body': '#151312',
    '--color-background-surface': '#1E1C1B',
    '--color-background-card': '#1E1C1B',
    '--color-background-popover': '#1E1C1B',
    '--color-background-muted': '#1E1C1B',
    '--color-background-inverted': '#EDEDED',

    '--color-overlay': 'rgba(0, 0, 0, 0.70)',
    '--color-overlay-hover': 'rgba(255, 255, 255, 0.06)',
    '--color-overlay-pressed': 'rgba(255, 255, 255, 0.10)',

    '--color-text-primary': '#F5F3F2',
    '--color-text-secondary': '#A6A2A0',
    '--color-text-disabled': '#6B6765',
    '--color-text-accent': '#F46C38',
    '--color-on-dark': '#FFFFFF',
    '--color-on-light': '#151312',

    '--color-icon-accent': '#F46C38',
    '--color-icon-primary': '#EDEDED',
    '--color-icon-secondary': '#A6A2A0',
    '--color-icon-disabled': '#6B6765',

    '--color-border': 'rgba(255, 255, 255, 0.12)',
    '--color-border-emphasized': 'rgba(255, 255, 255, 0.24)',
    '--color-border-control': 'rgba(255, 255, 255, 0.36)',

    '--color-shadow': 'rgba(0, 0, 0, 0.50)',
    '--color-tint-hover': 'rgba(255, 255, 255, 0.06)',
    '--focus-outline-color': '#F46C38',
  },

  localTokens: {
    // Core palette
    '--portfolio-bg': '#151312',
    '--portfolio-surface': '#1E1C1B',
    '--portfolio-surface-elevated': '#2A2726',
    '--portfolio-card': '#FFFFFF',
    '--portfolio-card-ink': '#111111',
    '--portfolio-card-muted': '#6A6B6E',
    '--portfolio-card-border': 'rgba(20, 18, 16, 0.08)',
    '--portfolio-form-input': '#353334',
    '--portfolio-form-input-border': 'transparent',
    '--portfolio-form-input-placeholder': '#989898',
    '--portfolio-form-label': '#888888',
    '--portfolio-form-label-size': '0.75rem',
    '--portfolio-text': '#FFFFFF',
    '--portfolio-muted': '#A6A2A0',
    '--portfolio-description': '#998F8F',
    '--portfolio-body-on-dark': '#A49C9C',
    '--portfolio-accent': '#F46C38',
    '--portfolio-accent-deep': '#D64003',
    '--portfolio-accent-soft': 'rgba(244, 108, 56, 0.16)',
    '--portfolio-success': '#7BD88F',
    '--portfolio-error': '#FF8F73',
    '--portfolio-heading-last': '#353334',
    '--portfolio-border': 'rgba(255, 255, 255, 0.12)',
    '--portfolio-border-strong': 'rgba(255, 255, 255, 0.24)',
    '--portfolio-nav-bg': 'rgba(28, 26, 25, 0.92)',
    '--portfolio-nav-border': 'rgba(255, 255, 255, 0.07)',
    '--portfolio-nav-active': 'rgba(255, 255, 255, 0.08)',
    '--portfolio-nav-shadow': '0 10px 30px rgba(0, 0, 0, 0.35)',
    '--portfolio-hover-highlight': 'rgba(255, 255, 255, 0.03)',
    '--portfolio-hover-card-inset': '-16px',

    // Layout
    '--portfolio-page-gutter': 'clamp(20px, 4vw, 40px)',
    '--portfolio-max-width': '1140px',
    '--portfolio-card-width': '344px',
    '--portfolio-card-height': '640px',
    '--portfolio-shell-gap': 'clamp(40px, 5.4vw, 100px)',
    '--portfolio-section-gap': 'clamp(76px, 8.2vw, 132px)',
    '--portfolio-content-narrow': '720px',
    '--portfolio-main-top': 'clamp(108px, 8.6vw, 160px)',
    '--portfolio-main-bottom': 'clamp(36px, 3vw, 48px)',
    '--portfolio-card-radius': '8px',
    '--portfolio-card-pad-x': '52px',
    '--portfolio-card-pad-top': '30px',
    '--portfolio-card-pad-bottom': '36px',
    '--portfolio-card-photo-radius': '8px',
    '--portfolio-card-actions-gap': '22px',
    '--portfolio-thumb-size': '134px',
    '--portfolio-thumb-radius': '8px',
    '--portfolio-tool-logo-size': '50px',
    '--portfolio-tool-logo-radius': '8px',
    '--portfolio-tool-columns-gap': '56px',
    '--portfolio-tool-rows-gap': '48px',
    '--portfolio-nav-top': '30px',
    '--portfolio-nav-radius': '8px',
    '--portfolio-nav-link-size': '48px',
    '--portfolio-sticky-top': '40px',
    '--portfolio-footer-slack': '30px',
    '--portfolio-map-height': 'clamp(220px, 19vw, 240px)',
    '--portfolio-map-radius': '8px',
    '--portfolio-control-radius': '8px',
    '--portfolio-control-height': '40px',
    // Outer textarea box is 200px including the 1px wrapper border.
    '--portfolio-control-textarea-height': 'calc(200px - 2px)',
    '--portfolio-hairline': '1px',

    // Map
    '--portfolio-map-land': '#1B1918',
    '--portfolio-map-land-alt': '#24201E',
    '--portfolio-map-park': '#1F3227',
    '--portfolio-map-water': '#1D3F58',
    '--portfolio-map-waterway': '#2D6B92',
    '--portfolio-map-road-casing': '#3B3531',
    '--portfolio-map-motorway': '#E27A4D',
    '--portfolio-map-primary': '#B56F49',
    '--portfolio-map-secondary': '#906D57',
    '--portfolio-map-minor': '#574D46',
    '--portfolio-map-boundary': '#655B55',
    '--portfolio-map-label-muted': '#C9C1BC',
    '--portfolio-map-label-road': '#D8CEC8',
    '--portfolio-map-label-water': '#7FB6D9',

    // Type
    '--portfolio-display-hero': 'clamp(3.9rem, 9.2vw, 6.875rem)',
    '--portfolio-display-section': 'clamp(3.3rem, 7.7vw, 5.7rem)',
    '--portfolio-display-leading': '1',
    '--portfolio-card-name-size': '2.2rem',
    '--portfolio-body-size': '1.125rem',
    '--portfolio-body-leading': '1.42',
    '--portfolio-small-size': '0.875rem',

    // Effects
    '--portfolio-card-shadow': '0 24px 60px rgba(0, 0, 0, 0.35)',
    '--portfolio-reveal-duration': '500ms',
    '--portfolio-reveal-ease': 'ease-in-out',
    '--portfolio-transition':
      'color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard)',
  },

  components: {
    card: {
      base: {
        borderRadius: 'var(--portfolio-card-radius)',
        boxShadow: 'var(--portfolio-card-shadow)',
      },
      'variant:default': {
        backgroundColor: 'var(--portfolio-card)',
        '--color-text-primary': 'var(--portfolio-card-ink)',
        '--color-text-secondary': 'var(--portfolio-card-muted)',
        '--color-text-accent': 'var(--portfolio-accent-deep)',
        '--color-icon-primary': 'var(--portfolio-card-ink)',
        '--color-icon-secondary': 'var(--portfolio-card-muted)',
        '--color-icon-accent': 'var(--portfolio-accent-deep)',
      },
    },

    field: {
      base: {
        gap: '8px',
      },
    },

    'text-input': {
      base: {
        height: 'var(--portfolio-control-height)',
        paddingBlock: '8px',
        paddingInline: '12px',
        borderRadius: 'var(--portfolio-control-radius)',
        borderColor: 'var(--portfolio-form-input-border)',
        backgroundColor: 'var(--portfolio-form-input)',
        '--text-body-size': '0.875rem',
        '--color-text-secondary': 'var(--portfolio-form-input-placeholder)',
        ':focus-within': {
          borderColor: 'var(--portfolio-accent)',
          boxShadow: 'inset 0 0 0 2px var(--portfolio-accent-soft)',
        },
      },
    },

    'text-area': {
      base: {
        borderRadius: 'var(--portfolio-control-radius)',
        borderColor: 'var(--portfolio-form-input-border)',
        backgroundColor: 'var(--portfolio-form-input)',
        '--text-body-size': '0.875rem',
        '--color-text-secondary': 'var(--portfolio-form-input-placeholder)',
        ':focus-within': {
          borderColor: 'var(--portfolio-accent)',
          boxShadow: 'inset 0 0 0 2px var(--portfolio-accent-soft)',
        },
      },
    },

    'text-area-control': {
      base: {
        minHeight: 'var(--portfolio-control-textarea-height)',
        paddingBlock: '8px',
        paddingInline: '12px',
      },
    },

    button: {
      base: {
        borderRadius: 'var(--portfolio-control-radius)',
        fontWeight: 'var(--font-weight-semibold)',
      },
    },
  },
});
