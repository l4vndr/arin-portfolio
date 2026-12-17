import {useEffect, useRef} from 'react';
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import {Stack} from '@astryxdesign/core/Stack';
import {FeatherIcon} from './FeatherIcon';
import {loadDarkMapStyle} from '../mapStyle';
import {profile} from '../data/site';

// MapLibre locates its worker relative to its module URL, which breaks when
// Vite pre-bundles the library and in production. Point it at an explicit
// asset URL so both dev and build resolve the worker.
setWorkerUrl(workerUrl);

/**
 * OpenFreeMap serves open-source OpenStreetMap vector tiles without an API key.
 * The detailed bright style is re-colored with the portfolio's dark map tokens
 * so city labels, roads, water, and parks stay readable on the dark theme.
 * See https://openfreemap.org.
 */
const FALLBACK_MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/dark';

export function MapPanel() {
  const canvasRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const {latitude, longitude, zoom, label} = profile.location;
    let map: MapLibreMap | undefined;
    let isCancelled = false;

    const enableScroll = () => map?.scrollZoom.enable();
    const disableScroll = () => map?.scrollZoom.disable();

    const setupMap = async () => {
      const style = await loadDarkMapStyle(canvas).catch(
        () => FALLBACK_MAP_STYLE_URL,
      );
      if (isCancelled) return;

      try {
        map = new MapLibreMap({
          container: canvas,
          style,
          center: [longitude, latitude],
          zoom,
          scrollZoom: false,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          attributionControl: {compact: true},
        });
      } catch {
        canvas.classList.add('map-panel__canvas--fallback');
        return;
      }

      map.addControl(
        new NavigationControl({
          showCompass: false,
          showZoom: true,
          visualizePitch: false,
        }),
        'bottom-right',
      );

      const markerElement = document.createElement('div');
      markerElement.className = 'map-panel__marker';
      markerElement.setAttribute('role', 'img');
      markerElement.setAttribute('aria-label', `Location marker for ${label}`);
      markerElement.title = label;

      new Marker({element: markerElement, anchor: 'center', offset: [0, -18]})
        .setLngLat([longitude, latitude])
        .addTo(map);

      canvas.addEventListener('pointerdown', enableScroll);
      canvas.addEventListener('focusin', enableScroll);
      canvas.addEventListener('focusout', disableScroll);
    };

    void setupMap();

    return () => {
      isCancelled = true;
      canvas.removeEventListener('pointerdown', enableScroll);
      canvas.removeEventListener('focusin', enableScroll);
      canvas.removeEventListener('focusout', disableScroll);
      map?.remove();
    };
  }, []);

  return (
    <figure className="map-panel">
      <Stack
        ref={canvasRef}
        className="map-panel__canvas"
        aria-label={`Map centered on ${profile.location.label}`}
      />
      <a
        className="map-panel__open"
        href={profile.location.mapsUrl}
        target="_blank"
        rel="noopener noreferrer">
        Open in Maps
        <FeatherIcon name="external-link" className="map-panel__icon" />
      </a>
    </figure>
  );
}
