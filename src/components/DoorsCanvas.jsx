import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const DOOR_POSITIONS = [-3.15, 0, 3.15];

function PortalImage({ screenshotSrc, active }) {
  const texture = useTexture(screenshotSrc);
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh position={[0, 0, 0.01]}>
      <planeGeometry args={[1.54, 2.84]} />
      <meshBasicMaterial
        map={texture}
        toneMapped={false}
        transparent
        opacity={active ? 1 : 0.28}
      />
    </mesh>
  );
}

function PortalScreen({ screenshotSrc, active, glowColor }) {
  return (
    <group position={[0, 0, -0.18]}>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.76, 3.06]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={active ? 0.52 : 0.08}
        />
      </mesh>
      {screenshotSrc && (
        <Suspense fallback={null}>
          <PortalImage screenshotSrc={screenshotSrc} active={active} />
        </Suspense>
      )}
    </group>
  );
}

function IndividualDoorDetails({ project, hovered, dimmed }) {
  const brassColor = dimmed ? '#6E5A35' : '#E0AE54';

  if (project.doorStyle === 'studio-glass') {
    return (
      <>
        <mesh position={[0.42, -0.02, 0.056]}>
          <boxGeometry args={[0.38, 2.15, 0.025]} />
          <meshStandardMaterial
            color="#99F6E4"
            emissive="#14B8A6"
            emissiveIntensity={hovered ? 1.1 : dimmed ? 0.05 : 0.32}
            roughness={0.14}
            metalness={0.12}
            transparent
            opacity={0.82}
          />
        </mesh>
        <mesh position={[1.38, 1.15, 0.068]}>
          <sphereGeometry args={[0.048, 16, 16]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#F97316"
            emissiveIntensity={hovered ? 2.1 : dimmed ? 0.15 : 0.8}
          />
        </mesh>
      </>
    );
  }

  if (project.doorStyle === 'vault-ribbed') {
    return (
      <>
        {[-0.45, -0.15, 0.15, 0.45].map((offset) => (
          <mesh key={offset} position={[0.82 + offset, -0.08, 0.056]}>
            <boxGeometry args={[0.14, 2.1, 0.024]} />
            <meshStandardMaterial
              color={project.accent}
              roughness={0.32}
              metalness={0.35}
            />
          </mesh>
        ))}
        <mesh position={[1.4, 0.22, 0.078]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.105, 0.105, 0.042, 24]} />
          <meshStandardMaterial color={brassColor} roughness={0.2} metalness={0.92} />
        </mesh>
      </>
    );
  }

  return (
    <>
      <mesh position={[0.82, 0.58, 0.056]}>
        <boxGeometry args={[1.14, 0.92, 0.024]} />
        <meshStandardMaterial color={project.accent} roughness={0.34} metalness={0.18} />
      </mesh>
      <mesh position={[0.82, -0.68, 0.056]}>
        <boxGeometry args={[1.14, 1.04, 0.024]} />
        <meshStandardMaterial color={project.accent} roughness={0.34} metalness={0.18} />
      </mesh>
    </>
  );
}

function DoorMesh({
  project,
  index,
  isFocused,
  isOpening,
  hoveredIndex,
  onHoverEnter,
  onHoverLeave,
  onSelect,
  isDark,
}) {
  const groupRef = useRef();
  const pivotRef = useRef();
  const lightRef = useRef();
  const floorGlowRef = useRef();
  const shadowVeilRef = useRef();

  const isHovered = hoveredIndex === index;
  const isAnotherHovered = hoveredIndex !== null && hoveredIndex !== index;
  const targetAngle = isOpening ? -1.9 : isHovered ? -0.46 : 0;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (pivotRef.current) {
      pivotRef.current.rotation.y = THREE.MathUtils.damp(
        pivotRef.current.rotation.y,
        targetAngle,
        isOpening ? 5 : 6.2,
        dt
      );
    }
    if (groupRef.current) {
      const targetZ = isHovered ? 0.2 : isAnotherHovered ? -0.22 : 0;
      groupRef.current.position.z = THREE.MathUtils.damp(
        groupRef.current.position.z,
        targetZ,
        5.5,
        dt
      );
    }
    if (lightRef.current) {
      const targetIntensity = isOpening
        ? 10
        : isHovered
          ? 5.2
          : isAnotherHovered
            ? 0.05
            : isFocused
              ? 1.35
              : 0.25;
      lightRef.current.intensity = THREE.MathUtils.damp(
        lightRef.current.intensity,
        targetIntensity,
        5.5,
        dt
      );
    }
    if (floorGlowRef.current) {
      const targetOpacity = isOpening ? 0.52 : isHovered ? 0.35 : 0;
      floorGlowRef.current.opacity = THREE.MathUtils.damp(
        floorGlowRef.current.opacity,
        targetOpacity,
        5.5,
        dt
      );
    }
    if (shadowVeilRef.current) {
      const targetVeil = isAnotherHovered ? 0.58 : 0;
      shadowVeilRef.current.opacity = THREE.MathUtils.damp(
        shadowVeilRef.current.opacity,
        targetVeil,
        6,
        dt
      );
    }
  });

  const frameColor = isDark ? '#2B2622' : '#3A322C';
  const brassColor = isAnotherHovered ? '#7A633A' : '#E0AE54';
  const xPos = DOOR_POSITIONS[index];

  return (
    <group ref={groupRef} position={[xPos, 0, 0]}>
      <pointLight
        ref={lightRef}
        position={[0, 0.25, -0.45]}
        color={project.glowColor || '#FFCF87'}
        intensity={0.35}
        distance={7.5}
        decay={2}
      />

      <mesh position={[0.1, -1.6, 0.85]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.9, 2.2]} />
        <meshBasicMaterial
          ref={floorGlowRef}
          color={project.glowColor || '#FFE4B5'}
          transparent
          opacity={0}
        />
      </mesh>

      <PortalScreen
        screenshotSrc={project.screenshotSrc}
        active={isHovered || isOpening}
        glowColor={project.glowColor || '#FFCF87'}
      />

      {/* Outer Architectural Door Frame + Crown Molding */}
      <mesh position={[-0.93, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 3.24, 0.28]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.2} />
      </mesh>
      <mesh position={[0.93, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 3.24, 0.28]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.06, 0.18, 0.32]} />
        <meshStandardMaterial color={frameColor} roughness={0.55} metalness={0.22} />
      </mesh>
      <mesh position={[0, 1.7, 0.04]}>
        <boxGeometry args={[2.2, 0.09, 0.38]} />
        <meshStandardMaterial color={brassColor} roughness={0.35} metalness={0.75} />
      </mesh>

      {/* Hinged Door Leaf */}
      <group
        ref={pivotRef}
        position={[-0.82, 0, 0.04]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverEnter(index);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHoverLeave();
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onSelect(index);
        }}
      >
        <mesh position={[0.82, -0.02, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.64, 2.98, 0.1]} />
          <meshStandardMaterial
            color={project.accent}
            roughness={0.4}
            metalness={0.14}
          />
        </mesh>

        <IndividualDoorDetails
          project={project}
          hovered={isHovered}
          dimmed={isAnotherHovered}
        />

        <mesh position={[0.82, 0.72, 0.08]}>
          <boxGeometry args={[1.16, 0.35, 0.026]} />
          <meshStandardMaterial color={brassColor} roughness={0.22} metalness={0.88} />
        </mesh>
        <Text
          position={[0.82, 0.72, 0.098]}
          fontSize={0.12}
          color="#141311"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.0}
          fontWeight={700}
        >
          {project.name.toUpperCase()}
        </Text>

        <Text
          position={[0.82, 1.18, 0.078]}
          fontSize={0.11}
          color="#F6F2EA"
          anchorX="center"
          anchorY="middle"
        >
          {project.plateNumber}
        </Text>

        <mesh position={[1.44, -0.08, 0.074]}>
          <boxGeometry args={[0.08, 0.28, 0.02]} />
          <meshStandardMaterial color={brassColor} roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[1.38, -0.08, 0.114]}>
          <boxGeometry args={[0.18, 0.04, 0.06]} />
          <meshStandardMaterial color={brassColor} roughness={0.18} metalness={0.92} />
        </mesh>
      </group>

      {/* Smooth Shadow Veil over non-hovered doors */}
      <mesh position={[0, 0.05, 0.24]}>
        <planeGeometry args={[2.2, 3.5]} />
        <meshBasicMaterial
          ref={shadowVeilRef}
          color="#09080A"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function SceneRig({
  activeIndex,
  hoveredIndex,
  openingIndex,
  isDark,
  onFlightComplete,
}) {
  const { camera } = useThree();
  const isFlyingRef = useRef(false);
  const lookAtXRef = useRef(0);
  const ambientRef = useRef();
  const dirLightRef = useRef();
  const spotRef = useRef();
  const spotTargetRef = useRef(new THREE.Object3D());

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target = spotTargetRef.current;
    }
  }, []);

  useEffect(() => {
    if (openingIndex === null || openingIndex === undefined) {
      isFlyingRef.current = false;
      return;
    }

    isFlyingRef.current = true;
    const targetX = DOOR_POSITIONS[openingIndex];

    const tl = gsap.timeline({
      onComplete: () => {
        onFlightComplete?.(openingIndex);
      },
    });

    tl.to(camera.position, {
      x: targetX,
      y: 0.12,
      z: 3.85,
      duration: 0.42,
      ease: 'power2.out',
    })
      .to(
        camera,
        {
          fov: 55,
          duration: 0.72,
          ease: 'power2.inOut',
          onUpdate: () => camera.updateProjectionMatrix(),
        },
        0.34
      )
      .to(
        camera.position,
        {
          x: targetX,
          y: 0.08,
          z: -0.75,
          duration: 0.72,
          ease: 'power2.inOut',
        },
        0.34
      );

    return () => tl.kill();
  }, [openingIndex, camera, onFlightComplete]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const focusIdx = hoveredIndex !== null ? hoveredIndex : activeIndex;
    const targetX = DOOR_POSITIONS[focusIdx] ?? 0;

    // Smooth ambient & directional lighting transitions (no shader pop)
    if (ambientRef.current) {
      const targetAmbient =
        hoveredIndex !== null ? (isDark ? 0.25 : 0.42) : isDark ? 0.58 : 0.9;
      ambientRef.current.intensity = THREE.MathUtils.damp(
        ambientRef.current.intensity,
        targetAmbient,
        5,
        dt
      );
    }
    if (dirLightRef.current) {
      const targetDir =
        hoveredIndex !== null ? 0.75 : isDark ? 1.15 : 1.5;
      dirLightRef.current.intensity = THREE.MathUtils.damp(
        dirLightRef.current.intensity,
        targetDir,
        5,
        dt
      );
    }
    if (spotRef.current) {
      const targetSpotIntensity = hoveredIndex !== null ? 15 : 0;
      spotRef.current.intensity = THREE.MathUtils.damp(
        spotRef.current.intensity,
        targetSpotIntensity,
        6,
        dt
      );
      spotRef.current.position.x = THREE.MathUtils.damp(
        spotRef.current.position.x,
        targetX,
        6,
        dt
      );
      spotTargetRef.current.position.x = spotRef.current.position.x;
      spotTargetRef.current.updateMatrixWorld();
    }

    if (isFlyingRef.current) return;

    const targetZ = hoveredIndex !== null ? 4.98 : 5.25;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.8, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15, 3.8, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.8, dt);
    lookAtXRef.current = THREE.MathUtils.damp(lookAtXRef.current, targetX, 4.2, dt);

    if (Math.abs(camera.fov - 44) > 0.05) {
      camera.fov = THREE.MathUtils.damp(camera.fov, 44, 5, dt);
      camera.updateProjectionMatrix();
    }
    camera.lookAt(lookAtXRef.current, 0.05, 0);
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={isDark ? 0.58 : 0.9} />
      <directionalLight
        ref={dirLightRef}
        position={[4, 6, 6]}
        intensity={isDark ? 1.15 : 1.5}
      />
      <directionalLight position={[-4, 3, 4]} intensity={0.45} color="#FFE0B2" />
      <primitive object={spotTargetRef.current} />
      <spotLight
        ref={spotRef}
        position={[0, 3.8, 3.6]}
        angle={0.42}
        penumbra={0.68}
        intensity={0}
        color="#FFF5E1"
      />
    </>
  );
}

export default function DoorsCanvas({
  projects,
  activeIndex,
  openingIndex,
  isDark,
  onSelectDoor,
  onFlightComplete,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const leaveTimerRef = useRef(null);

  const handleHoverEnter = (idx) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setHoveredIndex(idx);
  };

  const handleHoverLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    // Short grace window so moving between adjacent doors glides directly without snapping back
    leaveTimerRef.current = setTimeout(() => {
      setHoveredIndex(null);
    }, 75);
  };

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 5.25], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <mesh position={[0, -1.62, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 12]} />
        <meshStandardMaterial
          color={isDark ? '#12100E' : '#E5DDD0'}
          roughness={0.82}
          metalness={0.08}
        />
      </mesh>

      {projects.map((project, idx) => (
        <DoorMesh
          key={project.id}
          project={project}
          index={idx}
          isFocused={activeIndex === idx}
          isOpening={openingIndex === idx}
          hoveredIndex={hoveredIndex}
          isDark={isDark}
          onHoverEnter={handleHoverEnter}
          onHoverLeave={handleHoverLeave}
          onSelect={onSelectDoor}
        />
      ))}

      <SceneRig
        activeIndex={activeIndex}
        hoveredIndex={hoveredIndex}
        openingIndex={openingIndex}
        isDark={isDark}
        onFlightComplete={onFlightComplete}
      />
    </Canvas>
  );
}
