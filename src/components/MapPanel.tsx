import {useEffect, useRef} from 'react';
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import {ExternalLink} from 'lucide-react';
import {Icon} from '@astryxdesign/core/Icon';
import {Stack} from '@astryxdesign/core/Stack';
import {profile} from '../data/site';

// MapLibre locates its worker relative to its module URL, which breaks when
// Vite pre-bundles the library and in production. Point it at an explicit
// asset URL so both dev and build resolve the worker.
setWorkerUrl(workerUrl);

/**
 * OpenFreeMap serves open-source OpenStreetMap vector tiles and the dark
 * style without an API key. See https://openfreemap.org.
 */
const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/dark';

export function MapPanel() {
  const canvasRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const {latitude, longitude, zoom, label} = profile.location;
    let map: MapLibreMap;

    try {
      map = new MapLibreMap({
        container: canvas,
        style: MAP_STYLE_URL,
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

    new Marker({element: markerElement, anchor: 'center'})
      .setLngLat([longitude, latitude])
      .addTo(map);

    const enableScroll = () => map.scrollZoom.enable();
    const disableScroll = () => map.scrollZoom.disable();
    canvas.addEventListener('pointerdown', enableScroll);
    canvas.addEventListener('focusin', enableScroll);
    canvas.addEventListener('focusout', disableScroll);

    return () => {
      canvas.removeEventListener('pointerdown', enableScroll);
      canvas.removeEventListener('focusin', enableScroll);
      canvas.removeEventListener('focusout', disableScroll);
      map.remove();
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
        <Icon icon={ExternalLink} size="xsm" />
      </a>
    </figure>
  );
}
