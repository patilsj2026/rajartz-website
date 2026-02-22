import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function generatePositions(count) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  
  for (let i = 0; i < count; i++) {
    // Create a spherical distribution with some randomness
    const radius = 5 + Math.random() * 3;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
    
    // Varying particle sizes
    scales[i] = Math.random();
  }
  
  return { positions, scales };
}

export const Particles = ({ count = 2000 }) => {
  const points = useRef();
  const materialRef = useRef();

  const { positions, scales } = useMemo(() => generatePositions(count), [count]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (points.current) {
      // Smooth continuous rotation
      points.current.rotation.y = time * 0.08;
      points.current.rotation.x = Math.sin(time * 0.02) * 0.2;
      points.current.rotation.z = Math.cos(time * 0.015) * 0.1;
    }
    
    // Pulse effect on opacity
    if (materialRef.current) {
      materialRef.current.opacity = 0.6 + Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={scales.length}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.025}
        color="#d4af37"
        sizeAttenuation
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
