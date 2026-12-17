import type {MapOptions} from 'maplibre-gl';

const BRIGHT_STYLE_URL = 'https://tiles.openfreemap.org/styles/bright';

type MapStyleOption = Exclude<NonNullable<MapOptions['style']>, string>;

type MapPaint = Record<string, unknown>;

interface MapLayer {
  id: string;
  type: string;
  source?: string;
  'source-layer'?: string;
  paint?: MapPaint;
  layout?: MapPaint;
}

interface MapStyle {
  layers: MapLayer[];
  [key: string]: unknown;
}

interface MapPalette {
  background: string;
  land: string;
  landAlt: string;
  surface: string;
  surfaceElevated: string;
  park: string;
  water: string;
  waterway: string;
  roadCasing: string;
  motorway: string;
  primary: string;
  secondary: string;
  minor: string;
  boundary: string;
  label: string;
  labelMuted: string;
  labelRoad: string;
  labelWater: string;
  labelPoi: string;
}

function readPalette(element: Element): MapPalette {
  const styles = getComputedStyle(element);
  const read = (token: string) => styles.getPropertyValue(token).trim();

  return {
    background: read('--portfolio-bg'),
    land: read('--portfolio-map-land'),
    landAlt: read('--portfolio-map-land-alt'),
    surface: read('--portfolio-surface'),
    surfaceElevated: read('--portfolio-surface-elevated'),
    park: read('--portfolio-map-park'),
    water: read('--portfolio-map-water'),
    waterway: read('--portfolio-map-waterway'),
    roadCasing: read('--portfolio-map-road-casing'),
    motorway: read('--portfolio-map-motorway'),
    primary: read('--portfolio-map-primary'),
    secondary: read('--portfolio-map-secondary'),
    minor: read('--portfolio-map-minor'),
    boundary: read('--portfolio-map-boundary'),
    label: read('--portfolio-text'),
    labelMuted: read('--portfolio-map-label-muted'),
    labelRoad: read('--portfolio-map-label-road'),
    labelWater: read('--portfolio-map-label-water'),
    labelPoi: read('--portfolio-description'),
  };
}

function isRoadLabelLayer(id: string) {
  return (
    id.startsWith('highway-name') ||
    id.startsWith('highway-shield') ||
    id.startsWith('road_shield')
  );
}

function darkenMapStyle(style: MapStyle, palette: MapPalette): MapStyle {
  const layers = style.layers
    .filter(layer => !isRoadLabelLayer(layer.id))
    .map(layer => {
      const next: MapLayer = {...layer};
      const setPaint = (property: string, value: unknown) => {
        next.paint = {...(next.paint ?? {}), [property]: value};
      };

      const {id, type} = layer;
      const sourceLayer = layer['source-layer'];

      if (type === 'background') {
        setPaint('background-color', palette.background);
      } else if (type === 'fill') {
        if (id.startsWith('landcover-glacier') || id.startsWith('landcover-ice-shelf')) {
          setPaint('fill-color', palette.land);
        } else if (id.startsWith('landuse-residential')) {
          setPaint('fill-color', palette.land);
          setPaint('fill-opacity', [
            'interpolate',
            ['linear'],
            ['zoom'],
            8,
            0.7,
            12,
            0.5,
            16,
            0.25,
          ]);
        } else if (id.startsWith('landuse-suburb')) {
          setPaint('fill-color', palette.land);
          setPaint('fill-opacity', [
            'interpolate',
            ['linear'],
            ['zoom'],
            8,
            0.55,
            10,
            0,
          ]);
        } else if (id.startsWith('landuse-')) {
          setPaint('fill-color', palette.landAlt);
          setPaint('fill-opacity', 0.55);
        } else if (id.startsWith('landcover-wood')) {
          setPaint('fill-color', palette.park);
          setPaint('fill-opacity', 0.5);
        } else if (id.startsWith('landcover-sand')) {
          setPaint('fill-color', palette.landAlt);
        } else if (id.startsWith('park') || id.startsWith('landcover-grass')) {
          setPaint('fill-color', palette.park);
          if (id === 'park') {
            setPaint('fill-opacity', [
              'interpolate',
              ['exponential', 1.8],
              ['zoom'],
              9,
              0.75,
              12,
              0.45,
            ]);
          } else {
            setPaint('fill-opacity', 0.6);
          }
        } else if (id.startsWith('water')) {
          setPaint('fill-color', palette.water);
          if (id.includes('intermittent')) {
            setPaint('fill-opacity', 0.7);
          }
        } else if (id.startsWith('building')) {
          setPaint(
            'fill-color',
            id === 'building' ? palette.surface : palette.surfaceElevated,
          );
          setPaint('fill-outline-color', palette.surfaceElevated);
        } else if (id === 'road_area_pier') {
          setPaint('fill-color', palette.background);
        } else if (id === 'highway-area') {
          setPaint('fill-color', palette.landAlt);
          setPaint('fill-outline-color', palette.roadCasing);
        } else if (sourceLayer === 'aeroway') {
          setPaint('fill-color', palette.minor);
        }
      } else if (type === 'line') {
        if (id.startsWith('waterway')) {
          setPaint('line-color', palette.waterway);
        } else if (id === 'road_pier') {
          setPaint('line-color', palette.background);
        } else if (sourceLayer === 'transportation') {
          if (id.startsWith('aeroway') || id.includes('casing')) {
            setPaint('line-color', palette.roadCasing);
          } else if (id.includes('motorway') || id.includes('link')) {
            setPaint('line-color', palette.motorway);
          } else if (id.includes('trunk') || id.includes('primary')) {
            setPaint('line-color', palette.primary);
          } else if (id.includes('secondary') || id.includes('tertiary')) {
            setPaint('line-color', palette.secondary);
          } else if (id.includes('rail')) {
            setPaint('line-color', palette.roadCasing);
          } else if (id.includes('ferry')) {
            setPaint('line-color', palette.waterway);
          } else if (id.includes('path') || id.includes('service') || id.includes('track')) {
            setPaint('line-color', palette.minor);
          } else {
            setPaint('line-color', palette.minor);
          }
        } else if (sourceLayer === 'aeroway') {
          setPaint('line-color', palette.labelRoad);
        } else if (id.startsWith('boundary')) {
          setPaint('line-color', palette.boundary);
        }
      } else if (type === 'symbol') {
        const paint = layer.paint ?? {};

        if ('text-color' in paint) {
          if (id.includes('water')) {
            setPaint('text-color', palette.labelWater);
          } else if (id.includes('highway-name')) {
            setPaint('text-color', palette.labelRoad);
          } else if (id.includes('poi') || id === 'airport') {
            setPaint('text-color', palette.labelPoi);
          } else if (id.startsWith('label_')) {
            const isCity =
              id.includes('city') ||
              id.includes('town') ||
              id.includes('village') ||
              id.includes('country');
            setPaint('text-color', isCity ? palette.label : palette.labelMuted);
          } else {
            setPaint('text-color', palette.label);
          }
        }

        if ('text-halo-color' in paint) {
          setPaint('text-halo-color', palette.background);
        }

        if ('text-halo-width' in paint) {
          setPaint('text-halo-width', id === 'label_city' ? 1.8 : 1.4);
        }
      }

      return next;
    });

  return {...style, layers};
}

export async function loadDarkMapStyle(
  element: Element,
): Promise<MapStyleOption> {
  const response = await fetch(BRIGHT_STYLE_URL);
  if (!response.ok) {
    throw new Error(`Failed to load map style: ${response.status}`);
  }

  const style = (await response.json()) as MapStyle;
  return darkenMapStyle(style, readPalette(element)) as unknown as MapStyleOption;
}
