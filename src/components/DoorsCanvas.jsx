import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const DOOR_POSITIONS = [-3.15, 0, 3.15];

function PortalImage({ screenshotSrc, active, glowColor }) {
  const texture = useTexture(screenshotSrc);
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh position={[0, 0, 0.01]}>
      <planeGeometry args={[1.54, 2.84]} />
      <meshBasicMaterial
        map={texture}
        toneMapped={false}
        transparent
        opacity={active ? 0.98 : 0.35}
      />
    </mesh>
  );
}

function PortalScreen({ screenshotSrc, active, glowColor }) {
  return (
    <group position={[0, 0, -0.18]}>
      {/* Ambient glow backing */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.72, 3.02]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={active ? 0.42 : 0.12}
        />
      </mesh>
      {screenshotSrc && (
        <Suspense fallback={null}>
          <PortalImage
            screenshotSrc={screenshotSrc}
            active={active}
            glowColor={glowColor}
          />
        </Suspense>
      )}
    </group>
  );
}

function IndividualDoorDetails({ project, hovered }) {
  const brassColor = '#D4A148';

  if (project.doorStyle === 'studio-glass') {
    return (
      <>
        <mesh position={[0.42, -0.02, 0.055]}>
          <boxGeometry args={[0.38, 2.15, 0.025]} />
          <meshStandardMaterial
            color="#99F6E4"
            emissive="#14B8A6"
            emissiveIntensity={hovered ? 0.75 : 0.25}
            roughness={0.18}
            metalness={0.1}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh position={[1.38, 1.15, 0.065]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#F97316"
            emissiveIntensity={hovered ? 1.8 : 0.8}
          />
        </mesh>
      </>
    );
  }

  if (project.doorStyle === 'vault-ribbed') {
    return (
      <>
        {[-0.45, -0.15, 0.15, 0.45].map((offset) => (
          <mesh key={offset} position={[0.82 + offset, -0.08, 0.055]}>
            <boxGeometry args={[0.14, 2.1, 0.022]} />
            <meshStandardMaterial
              color={project.accent}
              roughness={0.35}
              metalness={0.3}
            />
          </mesh>
        ))}
        <mesh position={[1.4, 0.22, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 24]} />
          <meshStandardMaterial color={brassColor} roughness={0.22} metalness={0.9} />
        </mesh>
      </>
    );
  }

  return (
    <>
      <mesh position={[0.82, 0.58, 0.055]}>
        <boxGeometry args={[1.14, 0.92, 0.022]} />
        <meshStandardMaterial color={project.accent} roughness={0.36} metalness={0.14} />
      </mesh>
      <mesh position={[0.82, -0.68, 0.055]}>
        <boxGeometry args={[1.14, 1.04, 0.022]} />
        <meshStandardMaterial color={project.accent} roughness={0.36} metalness={0.14} />
      </mesh>
    </>
  );
}

function DoorMesh({
  project,
  index,
  isFocused,
  isOpening,
  onHoverChange,
  onSelect,
  isDark,
}) {
  const pivotRef = useRef();
  const lightRef = useRef();
  const [hovered, setHovered] = useState(false);

  const targetAngle = isOpening ? -1.88 : hovered ? -0.45 : 0;

  useFrame((_, delta) => {
    if (pivotRef.current) {
      pivotRef.current.rotation.y = THREE.MathUtils.damp(
        pivotRef.current.rotation.y,
        targetAngle,
        isOpening ? 5.5 : 7,
        delta
      );
    }
    if (lightRef.current) {
      const targetIntensity = isOpening ? 9 : hovered ? 4.5 : isFocused ? 1.2 : 0.2;
      lightRef.current.intensity = THREE.MathUtils.damp(
        lightRef.current.intensity,
        targetIntensity,
        6,
        delta
      );
    }
  });

  const frameColor = isDark ? '#272421' : '#38312B';
  const brassColor = '#D4A148';
  const xPos = DOOR_POSITIONS[index];

  return (
    <group position={[xPos, 0, 0]}>
      <pointLight
        ref={lightRef}
        position={[0, 0.2, -0.45]}
        color={project.glowColor || '#FFCF87'}
        intensity={0.3}
        distance={7}
        decay={2}
      />

      <PortalScreen
        screenshotSrc={project.screenshotSrc}
        active={hovered || isOpening}
        glowColor={project.glowColor || '#FFCF87'}
      />

      {/* Outer Door Frame */}
      <mesh position={[-0.92, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 3.2, 0.26]} />
        <meshStandardMaterial color={frameColor} roughness={0.62} metalness={0.18} />
      </mesh>
      <mesh position={[0.92, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 3.2, 0.26]} />
        <meshStandardMaterial color={frameColor} roughness={0.62} metalness={0.18} />
      </mesh>
      <mesh position={[0, 1.54, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.16, 0.28]} />
        <meshStandardMaterial color={frameColor} roughness={0.62} metalness={0.18} />
      </mesh>

      {/* Hinged Door Leaf */}
      <group
        ref={pivotRef}
        position={[-0.82, 0, 0.04]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHoverChange(index);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          onHoverChange(null);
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
            roughness={0.44}
            metalness={0.12}
          />
        </mesh>

        <IndividualDoorDetails project={project} hovered={hovered} />

        {/* Brass Nameplate */}
        <mesh position={[0.82, 0.72, 0.078]}>
          <boxGeometry args={[1.14, 0.34, 0.025]} />
          <meshStandardMaterial color={brassColor} roughness={0.24} metalness={0.85} />
        </mesh>
        <Text
          position={[0.82, 0.72, 0.095]}
          fontSize={0.12}
          color="#141311"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.0}
          fontWeight={700}
        >
          {project.name.toUpperCase()}
        </Text>

        {/* Door Number Plate */}
        <Text
          position={[0.82, 1.18, 0.075]}
          fontSize={0.11}
          color="#F6F2EA"
          anchorX="center"
          anchorY="middle"
        >
          {project.plateNumber}
        </Text>

        {/* Brass Handle */}
        <mesh position={[1.44, -0.08, 0.072]}>
          <boxGeometry args={[0.08, 0.28, 0.02]} />
          <meshStandardMaterial color={brassColor} roughness={0.24} metalness={0.88} />
        </mesh>
        <mesh position={[1.38, -0.08, 0.112]}>
          <boxGeometry args={[0.18, 0.04, 0.06]} />
          <meshStandardMaterial color={brassColor} roughness={0.2} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

function CameraRig({ activeIndex, openingIndex, onFlightComplete }) {
  const { camera } = useThree();
  const isFlyingRef = useRef(false);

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

    // Let the door swing open first, then glide smoothly through the doorway
    tl.to(camera.position, {
      x: targetX,
      y: 0.12,
      z: 3.9,
      duration: 0.42,
      ease: 'power2.out',
    })
      .to(
        camera,
        {
          fov: 54,
          duration: 0.72,
          ease: 'power2.inOut',
          onUpdate: () => camera.updateProjectionMatrix(),
        },
        0.35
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
        0.35
      );

    return () => tl.kill();
  }, [openingIndex, camera, onFlightComplete]);

  useFrame((_, delta) => {
    if (isFlyingRef.current) return;
    const targetX = DOOR_POSITIONS[activeIndex] ?? 0;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 4.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15, 4.5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 5.2, 4.5, delta);
    if (Math.abs(camera.fov - 44) > 0.05) {
      camera.fov = THREE.MathUtils.damp(camera.fov, 44, 5, delta);
      camera.updateProjectionMatrix();
    }
    camera.lookAt(camera.position.x, 0.05, 0);
  });

  return null;
}

export default function DoorsCanvas({
  projects,
  activeIndex,
  openingIndex,
  isDark,
  onSelectDoor,
  onFlightComplete,
}) {
  const [, setHoveredIndex] = useState(null);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 5.2], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={isDark ? 0.55 : 0.88} />
      <directionalLight position={[4, 6, 6]} intensity={isDark ? 1.15 : 1.5} />
      <directionalLight position={[-4, 3, 4]} intensity={0.45} color="#FFE0B2" />

      <mesh position={[0, -1.62, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 12]} />
        <meshStandardMaterial
          color={isDark ? '#141210' : '#E7DFD1'}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {projects.map((project, idx) => (
        <DoorMesh
          key={project.id}
          project={project}
          index={idx}
          isFocused={activeIndex === idx}
          isOpening={openingIndex === idx}
          isDark={isDark}
          onHoverChange={setHoveredIndex}
          onSelect={onSelectDoor}
        />
      ))}

      <CameraRig
        activeIndex={activeIndex}
        openingIndex={openingIndex}
        onFlightComplete={onFlightComplete}
      />
    </Canvas>
  );
}
