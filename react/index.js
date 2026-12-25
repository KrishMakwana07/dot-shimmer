'use client';
import { createElement, useEffect, useRef } from 'react';
import { DotShimmer } from '../dist/dot-shimmer.mjs';

export default function DotShimmerBox({ src, effect = 'both', intensity = 1, speed = 1, className, style }) {
  const host = useRef(null);
  const fx = useRef(null);

  useEffect(() => {
    fx.current = new DotShimmer(host.current);
    return () => fx.current.destroy();
  }, []);

  useEffect(() => { fx.current.set({ effect, intensity, speed }); }, [effect, intensity, speed]);

  useEffect(() => {
    if (src) fx.current.reveal(src).catch(console.error);
    else fx.current.reset();
  }, [src]);

  return createElement('div', { ref: host, className, style: { aspectRatio: '1', ...style } });
}
