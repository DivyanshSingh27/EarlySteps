import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Float, Environment, ContactShadows, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

export function Model({ scrollProgress, ...props }) {
  const group = useRef();
  // Ensure the model path is correct based on the asset provided
  const { nodes, materials, animations } = useGLTF('/honeybee_fixed.glb');
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play the flying/hovering animation
    if (actions && actions['_bee_hover']) {
      actions['_bee_hover'].play();
    }
  }, [actions]);

  // Interactive parallax logic
  useFrame((state) => {
    if (!group.current) return;
    
    // Smooth cursor-based parallax
    const targetX = (state.pointer.x * Math.PI) / 8;
    const targetY = (state.pointer.y * Math.PI) / 8;
    
    // At scroll 0 (top of page): Centered and large, flying.
    // At scroll 1 (bottom of 300vh): Moved to left, scaled down slightly to prevent text overlap.
    const startX = 0;
    const endX = -1.1; 
    const startY = 0;
    const endY = -1.0; 
    
    // Interpolate Scale dynamically (Scale adjusted between tiny and clipping sizes)
    const currentScale = THREE.MathUtils.lerp(0.05, 0.04, scrollProgress);
    group.current.scale.setScalar(currentScale);

    // Smoothly transition between states as user scrolls
    const currentX = THREE.MathUtils.lerp(startX, endX, scrollProgress);
    const currentY = THREE.MathUtils.lerp(startY, endY, scrollProgress);
    
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, currentX, 0.1);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, currentY, 0.1);

    // subtle scroll rotation
    const scrollRotation = scrollProgress * Math.PI;

    // Linear interpolation for smooth movement
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX + scrollRotation, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY, 0.05);
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <Float
        speed={2} // Animation speed
        rotationIntensity={0.5} // XYZ rotation intensity
        floatIntensity={1} // Up/down float intensity
        floatingRange={[-0.1, 0.1]} // Range of y-axis values the object will float within
      >
        <primitive 
          object={nodes.Scene || nodes.root || Object.values(nodes)[0]} 
          // Scale is now managed by the group in useFrame
        />
      </Float>
    </group>
  );
}

// Preload the model to prevent UI lag
useGLTF.preload('/honeybee_fixed.glb');

import { Canvas } from '@react-three/fiber';

const ModelViewer = ({ scrollProgress = 0 }) => {
  return (
    <div className="w-full h-full relative">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
        <React.Suspense fallback={null}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <Model scrollProgress={scrollProgress} />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default ModelViewer;
