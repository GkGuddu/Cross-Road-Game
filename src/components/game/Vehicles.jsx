import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore, playerState } from '@/store/useGameStore';
import { playCrashSound, playGameOverSound } from '@/utils/audio';

const tileSize = 42;
const minTileIndex = -8;
const maxTileIndex = 8;

function Wheel({ x }) {
  return (
    <mesh position={[x, 0, 6]}>
      <boxGeometry args={[12, 33, 12]} />
      <meshLambertMaterial color={0x333333} flatShading />
    </mesh>
  );
}

function useVehicleAnimation(ref, direction, speed) {
  useFrame((state, delta) => {
    if (!ref.current) return;
    const vehicle = ref.current;
    const beginningOfRow = (minTileIndex - 2) * tileSize;
    const endOfRow = (maxTileIndex + 2) * tileSize;

    if (direction) {
      vehicle.position.x = vehicle.position.x > endOfRow ? beginningOfRow : vehicle.position.x + speed * delta;
    } else {
      vehicle.position.x = vehicle.position.x < beginningOfRow ? endOfRow : vehicle.position.x - speed * delta;
    }
  });
}

function useHitDetection(vehicleRef, rowIndex) {
  const endGame = useGameStore((state) => state.endGame);
  const status = useGameStore((state) => state.status);
  const soundEnabled = useGameStore((state) => state.soundEnabled);

  useFrame(() => {
    if (status !== 'running') return;
    if (!vehicleRef.current || !playerState.ref) return;

    if (Math.abs(rowIndex - playerState.currentRow) <= 1) {
      const vehicleBox = new THREE.Box3().setFromObject(vehicleRef.current);
      const playerBox = new THREE.Box3().setFromObject(playerState.ref);

      if (playerBox.intersectsBox(vehicleBox)) {
        playCrashSound(soundEnabled);
        playGameOverSound(soundEnabled);
        endGame();
      }
    }
  });
}

export function Car({ rowIndex, initialTileIndex, direction, speed, color }) {
  const carRef = useRef(null);
  useVehicleAnimation(carRef, direction, speed);
  useHitDetection(carRef, rowIndex);

  return (
    <group
      position-x={initialTileIndex * tileSize}
      rotation-z={direction ? 0 : Math.PI}
      ref={carRef}
    >
      {/* Chassis */}
      <mesh position={[0, 0, 12]} castShadow receiveShadow>
        <boxGeometry args={[60, 30, 15]} />
        <meshLambertMaterial color={color} flatShading />
      </mesh>

      {/* Cabin */}
      <mesh position={[-6, 0, 25.5]} castShadow receiveShadow>
        <boxGeometry args={[33, 24, 12]} />
        <meshLambertMaterial color={0xffffff} flatShading />
      </mesh>

      <Wheel x={-18} />
      <Wheel x={18} />
    </group>
  );
}

export function Truck({ rowIndex, initialTileIndex, direction, speed, color }) {
  const truckRef = useRef(null);
  useVehicleAnimation(truckRef, direction, speed);
  useHitDetection(truckRef, rowIndex);

  return (
    <group
      position-x={initialTileIndex * tileSize}
      rotation-z={direction ? 0 : Math.PI}
      ref={truckRef}
    >
      {/* Trailer */}
      <mesh position={[-15, 0, 25]} castShadow receiveShadow>
        <boxGeometry args={[70, 35, 35]} />
        <meshLambertMaterial color={0xb4c6fc} flatShading />
      </mesh>

      {/* Cabin */}
      <mesh position={[35, 0, 20]} castShadow receiveShadow>
        <boxGeometry args={[30, 30, 30]} />
        <meshLambertMaterial color={color} flatShading />
      </mesh>

      <Wheel x={-35} />
      <Wheel x={5} />
      <Wheel x={37} />
    </group>
  );
}
