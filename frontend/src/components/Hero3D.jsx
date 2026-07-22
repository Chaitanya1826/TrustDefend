import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, Icosahedron } from '@react-three/drei';

function GlassCore() {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((state, delta) => {
    // Rotate outer glass shell
    outerRef.current.rotation.y += delta * 0.2;
    outerRef.current.rotation.x += delta * 0.15;
    
    // Rotate inner glowing core in opposite direction
    innerRef.current.rotation.y -= delta * 0.4;
    innerRef.current.rotation.z -= delta * 0.2;
  });

  return (
    <group>
      {/* Outer Premium Glass Shell */}
      {/* Using an Icosahedron (20-sided shape) for a tech/data look */}
      <Icosahedron ref={outerRef} args={[1.8, 0]}>
        <meshPhysicalMaterial 
          color="#ffffff"
          transmission={0.95} // Enables the glass refraction
          opacity={1}
          metalness={0.2}
          roughness={0.05}
          ior={1.5} // Index of refraction like real glass
          thickness={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </Icosahedron>

      {/* Inner Glowing Data Core */}
      <Icosahedron ref={innerRef} args={[0.7, 1]}>
        <meshStandardMaterial 
          color="#3b82f6" // TrustDefend Blue
          emissive="#3b82f6"
          emissiveIntensity={2}
          wireframe={true}
        />
      </Icosahedron>
      
      {/* Solid inner center so it's not totally empty */}
      <Icosahedron args={[0.3, 0]}>
        <meshStandardMaterial 
          color="#1d4ed8"
          emissive="#1d4ed8"
          emissiveIntensity={1}
        />
      </Icosahedron>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        {/* Bright, neutral lighting so the glass refracts well in BOTH light and dark modes */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={1} color="#60a5fa" />
        
        <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
          <GlassCore />
        </Float>

        {/* Glowing blue data particles */}
        <Sparkles count={120} scale={7} size={2.5} speed={0.3} opacity={0.6} color="#60a5fa" />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}
