import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sphere, MeshDistortMaterial, OrbitControls } from '@react-three/drei';

function AnimatedSphere() {
  const sphereRef = useRef();
  
  // Rotate the sphere slowly
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.x = t * 0.1;
      sphereRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={3}>
      <Sphere ref={sphereRef} args={[1, 64, 64]} scale={2.2} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#60a5fa"
          emissiveIntensity={0.5}
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
        />
      </Sphere>
      
      {/* Inner core to give depth */}
      <Sphere args={[1, 32, 32]} scale={1.8}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#c084fc"
          emissiveIntensity={0.5}
          attach="material"
          distort={0.3}
          speed={2}
          opacity={0.3}
          transparent={true}
        />
      </Sphere>
    </Float>
  );
}

function FloatingParticles() {
  return (
    <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1.5} />
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-0 bg-[#050510] pointer-events-auto cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <fog attach="fog" args={['#050510', 5, 20]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#c084fc" />
        <pointLight position={[-10, -10, -5]} intensity={2} color="#60a5fa" />
        
        <AnimatedSphere />
        <FloatingParticles />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.2}
        />
      </Canvas>
      {/* Interactive overlay hint */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/30 text-xs tracking-[0.3em] uppercase pointer-events-none animate-pulse">
        Interactive 3D Layer
      </div>
    </div>
  );
}
