import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// -----------------------------------
// Floating Particles Scene
// -----------------------------------
const PARTICLE_COUNT = 800;
const seededRandom = (seed) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453123;
  return x - Math.floor(x);
};

function FloatingParticles({ mouse, currentView }) {
  const meshRef = useRef();
  const materialRef = useRef();
  const targetRotation = useRef({ x: 0, y: 0 });
  const disperseProgress = useRef(0);

  // Generate particle positions
  const particles = useMemo(() => {
    const basePositions = new Float32Array(PARTICLE_COUNT * 3);
    const renderPositions = new Float32Array(PARTICLE_COUNT * 3);
    const speeds = new Float32Array(PARTICLE_COUNT);
    const phase = new Float32Array(PARTICLE_COUNT);
    const dirs = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Spread particles in a sphere
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 101);
      const r3 = seededRandom(i + 1001);
      const r4 = seededRandom(i + 2001);
      const r5 = seededRandom(i + 3001);
      const theta = r1 * Math.PI * 2;
      const phi = Math.acos(2 * r2 - 1);
      const r = 3 + r3 * 5;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      renderPositions[i * 3] = x;
      renderPositions[i * 3 + 1] = y;
      renderPositions[i * 3 + 2] = z;
      speeds[i] = r4 * 0.3 + 0.1;
      phase[i] = r5 * Math.PI * 2;

      const len = Math.sqrt(x * x + y * y + z * z) || 1;
      dirs[i * 3] = x / len;
      dirs[i * 3 + 1] = y / len;
      dirs[i * 3 + 2] = z / len;
    }

    return { basePositions, renderPositions, speeds, phase, dirs };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const time = state.clock.elapsedTime;
    const targetDisperse = currentView === 'projects' ? 1 : 0;
    disperseProgress.current = THREE.MathUtils.lerp(
      disperseProgress.current,
      targetDisperse,
      currentView === 'projects' ? 0.02 : 0.06
    );

    // Smooth mouse-following rotation
    targetRotation.current.x = mouse.current.y * 0.35;
    targetRotation.current.y = mouse.current.x * 0.45;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetRotation.current.x,
      0.02
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotation.current.y,
      0.02
    );

    // Gentle continuous rotation
    meshRef.current.rotation.z += delta * 0.02;

    // Animate individual particles (floating + dispersing on projects view)
    const posArr = meshRef.current.geometry.attributes.position.array;
    const spreadDistance = 13;
    const fadeStart = 0.55;
    const fadeProgress = THREE.MathUtils.clamp(
      (disperseProgress.current - fadeStart) / (1 - fadeStart),
      0,
      1
    );
    const fade = 1 - fadeProgress;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const speed = particles.speeds[i];
      const baseX = particles.basePositions[i3];
      const baseY = particles.basePositions[i3 + 1];
      const baseZ = particles.basePositions[i3 + 2];
      const spread = spreadDistance * disperseProgress.current;

      const floatX = Math.cos(time * speed * 0.7 + particles.phase[i]) * 0.08 * fade;
      const floatY = Math.sin(time * speed + particles.phase[i]) * 0.12 * fade;

      posArr[i3] = baseX + particles.dirs[i3] * spread + floatX;
      posArr[i3 + 1] = baseY + particles.dirs[i3 + 1] * spread + floatY;
      posArr[i3 + 2] = baseZ + particles.dirs[i3 + 2] * spread;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;

    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        0.5 * fade,
        0.08
      );
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={particles.renderPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.025}
        color="#ffffff"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// -----------------------------------
// Ethereal Ring
// -----------------------------------
function EtherealRing({ mouse, currentView }) {
  const ringRef = useRef();
  const materialRef = useRef();
  const fadeProgressRef = useRef(0);

  useFrame((state) => {
    if (!ringRef.current) return;

    const time = state.clock.elapsedTime;

    ringRef.current.rotation.x = THREE.MathUtils.lerp(
      ringRef.current.rotation.x,
      Math.PI / 2 + mouse.current.y * 0.18,
      0.015
    );
    ringRef.current.rotation.z = THREE.MathUtils.lerp(
      ringRef.current.rotation.z,
      mouse.current.x * 0.14 + time * 0.05,
      0.015
    );

    if (materialRef.current) {
      const targetFade = currentView === 'projects' ? 1 : 0;
      fadeProgressRef.current = THREE.MathUtils.lerp(
        fadeProgressRef.current,
        targetFade,
        currentView === 'projects' ? 0.02 : 0.06
      );
      const fadeStart = 0.45;
      const fade = 1 - THREE.MathUtils.clamp(
        (fadeProgressRef.current - fadeStart) / (1 - fadeStart),
        0,
        1
      );
      materialRef.current.opacity = THREE.MathUtils.lerp(materialRef.current.opacity, 0.12 * fade, 0.06);
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[3.5, 0.008, 16, 200]} />
      <meshBasicMaterial
        ref={materialRef}
        color="#ffffff"
        transparent
        opacity={0.12}
      />
    </mesh>
  );
}

// -----------------------------------
// Secondary Ring
// -----------------------------------
function SecondaryRing({ mouse, currentView }) {
  const ringRef = useRef();
  const materialRef = useRef();
  const fadeProgressRef = useRef(0);

  useFrame((state) => {
    if (!ringRef.current) return;

    const time = state.clock.elapsedTime;

    ringRef.current.rotation.x = THREE.MathUtils.lerp(
      ringRef.current.rotation.x,
      Math.PI / 3 + mouse.current.y * 0.12,
      0.01
    );
    ringRef.current.rotation.y = THREE.MathUtils.lerp(
      ringRef.current.rotation.y,
      mouse.current.x * 0.18 + time * 0.03,
      0.01
    );

    if (materialRef.current) {
      const targetFade = currentView === 'projects' ? 1 : 0;
      fadeProgressRef.current = THREE.MathUtils.lerp(
        fadeProgressRef.current,
        targetFade,
        currentView === 'projects' ? 0.02 : 0.06
      );
      const fadeStart = 0.45;
      const fade = 1 - THREE.MathUtils.clamp(
        (fadeProgressRef.current - fadeStart) / (1 - fadeStart),
        0,
        1
      );
      materialRef.current.opacity = THREE.MathUtils.lerp(materialRef.current.opacity, 0.06 * fade, 0.06);
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
      <torusGeometry args={[4.2, 0.005, 16, 200]} />
      <meshBasicMaterial
        ref={materialRef}
        color="#ffffff"
        transparent
        opacity={0.06}
      />
    </mesh>
  );
}

// -----------------------------------
// Canvas Background Component
// -----------------------------------
const CanvasBackground = ({ currentView }) => {
  const mouse = useRef({ x: 0, y: 0 });
  const targetMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let frameId;
    let isCancelled = false;

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetMouse.current.x = nx;
      targetMouse.current.y = ny;
    };

    const smoothFollow = () => {
      if (isCancelled) return;
      mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, targetMouse.current.x, 0.08);
      mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, targetMouse.current.y, 0.08);
      frameId = requestAnimationFrame(smoothFollow);
    };

    window.addEventListener('mousemove', handleMouseMove);
    frameId = requestAnimationFrame(smoothFollow);

    return () => {
      isCancelled = true;
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0" id="canvas-background">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        style={{ background: '#0a0a0a' }}
        dpr={[1, 1.5]}
      >
        {/* Subtle ambient light */}
        <ambientLight intensity={0.15} />

        {/* Floating particles */}
        <FloatingParticles mouse={mouse} currentView={currentView} />

        {/* Decorative rings */}
        <EtherealRing mouse={mouse} currentView={currentView} />
        <SecondaryRing mouse={mouse} currentView={currentView} />
      </Canvas>
    </div>
  );
};

export default CanvasBackground;
