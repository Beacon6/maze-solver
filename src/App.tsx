import { useState } from 'react';

import Maze from './components/maze/Maze';
import Navbar from './components/Navbar';
import SetupScreen from './components/SetupScreen';
import { type MazeState, type Size } from './types';

function App() {
  const [size, setSize] = useState<Size>();
  const [preset, setPreset] = useState<MazeState>();

  const handleSetPreset = (preset: MazeState): void => {
    setPreset(preset);
    setSize(preset.size);
  };

  const handleNewMaze = (): void => {
    setSize(undefined);
    setPreset(undefined);
  };

  return (
    <>
      <header className="bg-surface-dark">
        <Navbar />
      </header>
      <main className="max-w-5xl mx-auto px-5 py-4">
        {size ? (
          <Maze size={size} preset={preset} onNewMaze={handleNewMaze} />
        ) : (
          <SetupScreen onSubmit={setSize} onPreset={handleSetPreset} />
        )}
      </main>
    </>
  );
}

export default App;
