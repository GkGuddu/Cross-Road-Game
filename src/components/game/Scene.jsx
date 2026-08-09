import React from 'react';

export function Scene({ children }) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[100, 100, 100]} intensity={0.4} />
      {children}
    </>
  );
}
