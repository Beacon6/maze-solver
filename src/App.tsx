import { useState } from 'react';

import Maze from './components/maze/Maze';
import Navbar from './components/Navbar';
import SetupScreen from './components/SetupScreen';
import { type MazeState, type Size } from './types';

function App() {
  const [size, setSize] = useState<Size>();
  const [preset, setPreset] = useState<MazeState | null>(null);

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
          <SetupScreen onSubmit={setSize} onPreset={handleSetPreset} />
        )}
      </main>
    </>
  );
}

export default App;
