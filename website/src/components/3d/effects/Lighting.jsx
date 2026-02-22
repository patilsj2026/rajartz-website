import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Lighting = () => {
  const spotLight1 = useRef();
  const spotLight2 = useRef();
  const rimLight = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Animate spotlights for cinematic movement
    if (spotLight1.current) {
      spotLight1.current.position.x = Math.sin(time * 0.3) * 3;
      spotLight1.current.position.z = Math.cos(time * 0.3) * 3;
    }
    
    if (spotLight2.current) {
      spotLight2.current.position.x = Math.cos(time * 0.2) * 4;
      spotLight2.current.position.z = Math.sin(time * 0.2) * 4;
    }

    // Subtle intensity pulse
    if (rimLight.current) {
      rimLight.current.intensity = 0.8 + Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <>
      {/* Ambient base lighting */}
      <ambientLight intensity={0.15} color="#1a1a1a" />
      
      {/* Main key light - soft white */}
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.2} 
        color="#ffffff"
        castShadow
      />
      
      {/* Primary gold spotlight */}
      <spotLight
        ref={spotLight1}
        position={[0, 6, 3]}
        angle={0.4}
        penumbra={1}
        intensity={2.5}
        color="#d4af37"
        castShadow
        distance={20}
      />
      
      {/* Secondary gold spotlight for depth */}
      <spotLight
        ref={spotLight2}
        position={[5, 4, -2]}
        angle={0.5}
        penumbra={0.8}
        intensity={1.8}
        color="#ffd700"
        distance={15}
      />
      
      {/* Rim light for edge definition */}
      <pointLight 
        ref={rimLight}
        position={[-8, 2, -5]} 
        intensity={0.8} 
        color="#00d4ff"
        distance={20}
      />
      
      {/* Accent lights for cinematic feel */}
      <pointLight position={[5, -3, 5]} intensity={0.4} color="#d4af37" distance={15} />
      <pointLight position={[-5, 3, -3]} intensity={0.3} color="#ff6b35" distance={12} />
      
      {/* Subtle fill light */}
      <hemisphereLight 
        intensity={0.3} 
        color="#d4af37" 
        groundColor="#1a1a1a" 
      />
    </>
  );
};
