import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Particles } from './effects/Particles';
import { Lighting } from './effects/Lighting';

export const HeroScene = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={60} />
        <Suspense fallback={null}>
          <Lighting />
          <Particles count={3000} />
          <fog attach="fog" args={['#000000', 5, 20]} />
        </Suspense>
      </Canvas>
    </div>
  );
};
