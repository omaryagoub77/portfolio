import { useEffect, useRef } from 'react';
import { mountLightRays } from './runtime/light-rays.js';
import { mountReveals } from './runtime/scroll-reveal.js';

export function HeroRays() {
  const layer = useRef(null);
  useEffect(() => mountLightRays(layer.current), []);
  return (
    <div className="light-rays" aria-hidden="true" ref={layer}>
      <canvas className="light-rays__canvas" />
    </div>
  );
}

export function useReveals() {
  const container = useRef(null);
  useEffect(() => mountReveals(container.current), []);
  return container;
}
