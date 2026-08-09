import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore, playerState, queueMove } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { playHopSound } from '@/utils/audio';

const tileSize = 42;

function setPosition(player, progress) {
  const startX = playerState.currentTile * tileSize;
  const startY = playerState.currentRow * tileSize;
  let endX = startX;
  let endY = startY;

  if (playerState.movesQueue[0] === 'left') endX -= tileSize;
  if (playerState.movesQueue[0] === 'right') endX += tileSize;
  if (playerState.movesQueue[0] === 'forward') endY += tileSize;
  if (playerState.movesQueue[0] === 'backward') endY -= tileSize;

  player.position.x = THREE.MathUtils.lerp(startX, endX, progress);
  player.position.y = THREE.MathUtils.lerp(startY, endY, progress);
  
  if (player.children[0]) {
    player.children[0].position.z = Math.sin(progress * Math.PI) * 12;
  }
}

function setRotation(player, progress) {
  let endRotation = 0;
  if (playerState.movesQueue[0] === 'forward') endRotation = 0;
  if (playerState.movesQueue[0] === 'left') endRotation = Math.PI / 2;
  if (playerState.movesQueue[0] === 'right') endRotation = -Math.PI / 2;
  if (playerState.movesQueue[0] === 'backward') endRotation = Math.PI;

  if (player.children[0]) {
    player.children[0].rotation.z = THREE.MathUtils.lerp(
      player.children[0].rotation.z,
      endRotation,
      progress
    );
  }
}

function stepCompleted(soundEnabled) {
  const direction = playerState.movesQueue.shift();

  if (direction === 'forward') playerState.currentRow += 1;
  if (direction === 'backward') playerState.currentRow -= 1;
  if (direction === 'left') playerState.currentTile -= 1;
  if (direction === 'right') playerState.currentTile += 1;

  const rows = useMapStore.getState().rows;
  if (playerState.currentRow >= rows.length - 10) {
    useMapStore.getState().addRows(15);
  }

  useGameStore.getState().updateScore(playerState.currentRow);
  playHopSound(soundEnabled);
}

function usePlayerAnimation(playerRef) {
  const moveClock = useRef(new THREE.Clock(false));
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const status = useGameStore((state) => state.status);

  useFrame(() => {
    if (status !== 'running') return;
    if (!playerRef.current) return;
    if (!playerState.movesQueue.length) return;
    const player = playerRef.current;

    if (!moveClock.current.running) moveClock.current.start();

    const stepTime = 0.18;
    const progress = Math.min(1, moveClock.current.getElapsedTime() / stepTime);

    setPosition(player, progress);
    setRotation(player, progress);

    if (progress >= 1) {
      stepCompleted(soundEnabled);
      moveClock.current.stop();
    }
  });
}

function useKeyboardControls() {
  const status = useGameStore((state) => state.status);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (status !== 'running') return;

      const mapRows = useMapStore.getState().rows;
      if (event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') {
        event.preventDefault();
        queueMove('forward', mapRows);
      } else if (event.key === 'ArrowDown' || event.key === 's' || event.key === 'S') {
        event.preventDefault();
        queueMove('backward', mapRows);
      } else if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
        event.preventDefault();
        queueMove('left', mapRows);
      } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
        event.preventDefault();
        queueMove('right', mapRows);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status]);
}

// 🐔 Chick 3D Voxel Model
function ChickenMesh() {
  return (
    <group>
      {/* White Body */}
      <mesh position={[0, 0, 9]} castShadow receiveShadow>
        <boxGeometry args={[16, 16, 18]} />
        <meshLambertMaterial color={0xffffff} flatShading />
      </mesh>

      {/* Red Comb */}
      <mesh position={[0, 0, 20]} castShadow receiveShadow>
        <boxGeometry args={[4, 6, 4]} />
        <meshLambertMaterial color={0xef4444} flatShading />
      </mesh>

      {/* Orange Beak */}
      <mesh position={[0, 9, 12]} castShadow receiveShadow>
        <boxGeometry args={[6, 5, 4]} />
        <meshLambertMaterial color={0xf97316} flatShading />
      </mesh>

      {/* Red Wattle */}
      <mesh position={[0, 8.5, 9]} castShadow receiveShadow>
        <boxGeometry args={[3, 3, 3]} />
        <meshLambertMaterial color={0xef4444} flatShading />
      </mesh>

      {/* Black Eyes */}
      <mesh position={[-4, 8.2, 14]} castShadow>
        <boxGeometry args={[2, 1, 2]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>
      <mesh position={[4, 8.2, 14]} castShadow>
        <boxGeometry args={[2, 1, 2]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>

      {/* Wings */}
      <mesh position={[-9, 0, 9]} castShadow>
        <boxGeometry args={[2, 10, 8]} />
        <meshLambertMaterial color={0xfef08a} flatShading />
      </mesh>
      <mesh position={[9, 0, 9]} castShadow>
        <boxGeometry args={[2, 10, 8]} />
        <meshLambertMaterial color={0xfef08a} flatShading />
      </mesh>
    </group>
  );
}

// 🐥 Ducky 3D Voxel Model
function DuckMesh() {
  return (
    <group>
      {/* Yellow Body */}
      <mesh position={[0, 0, 8]} castShadow receiveShadow>
        <boxGeometry args={[18, 18, 16]} />
        <meshLambertMaterial color={0xfacc15} flatShading />
      </mesh>

      {/* Duck Beak */}
      <mesh position={[0, 10, 9]} castShadow receiveShadow>
        <boxGeometry args={[10, 7, 4]} />
        <meshLambertMaterial color={0xf97316} flatShading />
      </mesh>

      {/* Hair Tuft */}
      <mesh position={[0, 0, 17.5]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 5]} />
        <meshLambertMaterial color={0xeab308} flatShading />
      </mesh>

      {/* Eyes */}
      <mesh position={[-4.5, 9.2, 12.5]} castShadow>
        <boxGeometry args={[2.5, 1, 2.5]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>
      <mesh position={[4.5, 9.2, 12.5]} castShadow>
        <boxGeometry args={[2.5, 1, 2.5]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>

      {/* Wings */}
      <mesh position={[-10, 0, 8]} castShadow>
        <boxGeometry args={[2, 10, 8]} />
        <meshLambertMaterial color={0xfde047} flatShading />
      </mesh>
      <mesh position={[10, 0, 8]} castShadow>
        <boxGeometry args={[2, 10, 8]} />
        <meshLambertMaterial color={0xfde047} flatShading />
      </mesh>
    </group>
  );
}

// 🐸 Froggo 3D Voxel Model
function FrogMesh() {
  return (
    <group>
      {/* Green Body */}
      <mesh position={[0, 0, 7]} castShadow receiveShadow>
        <boxGeometry args={[18, 16, 14]} />
        <meshLambertMaterial color={0x22c55e} flatShading />
      </mesh>

      {/* Light Green Belly */}
      <mesh position={[0, 8.1, 6]} castShadow receiveShadow>
        <boxGeometry args={[12, 1, 10]} />
        <meshLambertMaterial color={0xbbf7d0} flatShading />
      </mesh>

      {/* Left Eye Stalk */}
      <mesh position={[-5, 4, 15.5]} castShadow receiveShadow>
        <boxGeometry args={[5, 5, 5]} />
        <meshLambertMaterial color={0x22c55e} flatShading />
      </mesh>
      <mesh position={[-5, 5, 16]} castShadow>
        <boxGeometry args={[3.5, 3.5, 3.5]} />
        <meshLambertMaterial color={0xffffff} flatShading />
      </mesh>
      <mesh position={[-5, 6.2, 16]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshLambertMaterial color={0x0f172a} flatShading />
      </mesh>

      {/* Right Eye Stalk */}
      <mesh position={[5, 4, 15.5]} castShadow receiveShadow>
        <boxGeometry args={[5, 5, 5]} />
        <meshLambertMaterial color={0x22c55e} flatShading />
      </mesh>
      <mesh position={[5, 5, 16]} castShadow>
        <boxGeometry args={[3.5, 3.5, 3.5]} />
        <meshLambertMaterial color={0xffffff} flatShading />
      </mesh>
      <mesh position={[5, 6.2, 16]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshLambertMaterial color={0x0f172a} flatShading />
      </mesh>

      {/* Rosy Cheeks */}
      <mesh position={[-6.5, 8.2, 7]} castShadow>
        <boxGeometry args={[3, 1, 2]} />
        <meshLambertMaterial color={0xf472b6} flatShading />
      </mesh>
      <mesh position={[6.5, 8.2, 7]} castShadow>
        <boxGeometry args={[3, 1, 2]} />
        <meshLambertMaterial color={0xf472b6} flatShading />
      </mesh>
    </group>
  );
}

// 🦊 Foxy 3D Voxel Model
function FoxMesh() {
  return (
    <group>
      {/* Orange Body */}
      <mesh position={[0, 0, 9]} castShadow receiveShadow>
        <boxGeometry args={[16, 16, 18]} />
        <meshLambertMaterial color={0xeab308} flatShading />
      </mesh>

      {/* White Snout */}
      <mesh position={[0, 8.5, 8]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshLambertMaterial color={0xffffff} flatShading />
      </mesh>

      {/* Black Nose */}
      <mesh position={[0, 11, 9.5]} castShadow>
        <boxGeometry args={[3, 2, 3]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>

      {/* Black Eyes */}
      <mesh position={[-4.5, 8.2, 13]} castShadow>
        <boxGeometry args={[2, 1, 3]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>
      <mesh position={[4.5, 8.2, 13]} castShadow>
        <boxGeometry args={[2, 1, 3]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>

      {/* Left Ear */}
      <mesh position={[-5, 0, 20]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 6]} />
        <meshLambertMaterial color={0xeab308} flatShading />
      </mesh>
      <mesh position={[-5, 0.5, 20.5]} castShadow>
        <boxGeometry args={[2, 2, 4]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>

      {/* Right Ear */}
      <mesh position={[5, 0, 20]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 6]} />
        <meshLambertMaterial color={0xeab308} flatShading />
      </mesh>
      <mesh position={[5, 0.5, 20.5]} castShadow>
        <boxGeometry args={[2, 2, 4]} />
        <meshLambertMaterial color={0x1e293b} flatShading />
      </mesh>

      {/* Fluffy Tail */}
      <mesh position={[0, -9, 11]} rotation-x={-0.3} castShadow receiveShadow>
        <boxGeometry args={[6, 8, 6]} />
        <meshLambertMaterial color={0xeab308} flatShading />
      </mesh>
      <mesh position={[0, -13, 13]} rotation-x={-0.3} castShadow receiveShadow>
        <boxGeometry args={[6, 4, 6]} />
        <meshLambertMaterial color={0xffffff} flatShading />
      </mesh>
    </group>
  );
}

function CharacterMesh({ characterId }) {
  switch (characterId) {
    case 'duck':
      return <DuckMesh />;
    case 'frog':
      return <FrogMesh />;
    case 'fox':
      return <FoxMesh />;
    case 'chicken':
    default:
      return <ChickenMesh />;
  }
}

export function Player() {
  const player = useRef(null);
  const lightRef = useRef(null);
  const camera = useThree((state) => state.camera);
  const character = useGameStore((state) => state.character);

  usePlayerAnimation(player);
  useKeyboardControls();

  useEffect(() => {
    if (!player.current) return;
    if (!lightRef.current) return;

    player.current.add(camera);
    lightRef.current.target = player.current;

    playerState.ref = player.current;
  }, [camera]);

  return (
    <group ref={player}>
      {/* Render 3D Voxel Mesh based on selected runner */}
      <CharacterMesh characterId={character?.id} />

      {/* Directional light shadow caster */}
      <directionalLight
        ref={lightRef}
        position={[-100, -100, 200]}
        up={[0, 0, 1]}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-400}
        shadow-camera-right={400}
        shadow-camera-top={400}
        shadow-camera-bottom={-400}
        shadow-camera-near={50}
        shadow-camera-far={400}
      />
    </group>
  );
}
