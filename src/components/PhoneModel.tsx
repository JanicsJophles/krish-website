'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';

// This is the component that loads your .glb file
function Model() {
  // 1. Download an iPhone .glb file (from Sketchfab, etc.)
  // 2. Put it in your /public folder
  // 3. Change the path here:
  // For now, we'll create a simple placeholder geometry
  // Replace this with: const { scene } = useGLTF('/iphone-model.glb');
  
  // Placeholder: a simple box until the model is added
  return (
    <mesh>
      <boxGeometry args={[1.8, 3.6, 0.27]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
  );
  
  // Uncomment when you have the model:
  // const { scene } = useGLTF('/iphone-model.glb');
  // return <primitive object={scene} scale={1.0} />;
}

// This is the main canvas wrapper
export function PhoneModel() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 25 }}>
      {/* Add lighting */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} />
      <directionalLight position={[-10, -10, -5]} intensity={1} />
      
      <Suspense fallback={null}>
        <Model />
      </Suspense>
      
      {/* Controls to let user spin it (optional) */}
      <OrbitControls 
        autoRotate 
        autoRotateSpeed={4.0}
        enableZoom={false} 
        enablePan={false}
      />
    </Canvas>
  );
}

