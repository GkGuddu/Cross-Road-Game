'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './Scene';
import { Player } from './Player';
import { Map } from './Map';

export default function GameCanvas() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 bg-slate-950">
      <Canvas
        orthographic
        shadows
        camera={{
          up: [0, 0, 1],
          position: [300, -300, 300],
          near: -1000,
          far: 2000,
          zoom: 1.6,
        }}
      >
        <Scene>
          <Player />
          <Map />
        </Scene>
      </Canvas>
    </div>
  );
}
