import { useState } from 'react';

import Maze from './components/Maze';
import Navbar from './components/Navbar';
import SizeInput from './components/SizeInput';
import { type MazeState, type Size } from './utils/types';

function App() {
  const [size, setSize] = useState<Size>();
  const [preset, setPreset] = useState<MazeState | null>(null);

  const handleSetSize = (size: Size): void => {
    setSize(size);
  };

  const handleSetPreset = (preset: MazeState): void => {
    setPreset(preset);
    setSize(preset.size);
  };

  return (
    <>
      <header className="max-w-5xl mx-auto p-5">
        <Navbar />
      </header>
      <main className="max-w-5xl mx-auto p-5">
        {size ? (
          <Maze size={size} preset={preset} />
        ) : (
          <SizeInput onSubmit={handleSetSize} onPreset={handleSetPreset} />
        )}
      </main>
    </>
  );
}

export default App;
