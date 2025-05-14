import React from 'react';
import GameConsole from './components/GameConsole';
import styled from 'styled-components';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f5f5f5;
  position: relative;
`;

const SideImage = styled.img<{ left?: number; top?: number; rotate?: number; scale?: number }>`
  position: absolute;
  right: ${props => props.left !== undefined ? 'auto' : `${-40 + Math.random() * 40}px`};
  left: ${props => props.left !== undefined ? `${props.left}px` : 'auto'};
  bottom: ${props => props.top !== undefined ? 'auto' : `${60 + Math.random() * 80}px`};
  top: ${props => props.top !== undefined ? `${props.top}px` : 'auto'};
  width: ${props => props.scale ? 60 * props.scale : 60 + Math.random() * 60}px;
  height: auto;
  opacity: 0.7;
  z-index: 4;
  pointer-events: none;
  transform: rotate(${props => props.rotate ?? (Math.random() * 60 - 30)}deg);
`;

const App: React.FC = () => {
  // Generate 100 gambar di kanan bawah
  const imagesRight = Array.from({ length: 100 }).map((_, i) => {
    const rotate = Math.random() * 60 - 30;
    const scale = 0.7 + Math.random() * 0.7;
    return (
      <SideImage
        key={`right-${i}`}
        src="/image.png"
        alt="dekorasi"
        style={{
          right: `${-40 + Math.random() * 40}px`,
          bottom: `${60 + Math.random() * 80}px`,
        }}
        rotate={rotate}
        scale={scale}
      />
    );
  });

  // Generate 100 gambar di kiri bawah
  const imagesLeft = Array.from({ length: 100 }).map((_, i) => {
    const rotate = Math.random() * 60 - 30;
    const scale = 0.7 + Math.random() * 0.7;
    return (
      <SideImage
        key={`left-${i}`}
        src="/image.png"
        alt="dekorasi"
        style={{
          left: `${-40 + Math.random() * 40}px`,
          bottom: `${60 + Math.random() * 80}px`,
        }}
        rotate={rotate}
        scale={scale}
      />
    );
  });

  return (
    <AppContainer>
      {imagesRight}
      {imagesLeft}
      <GameConsole />
    </AppContainer>
  );
};

export default App; 