import { useEffect, useState } from 'react';

import { type MazeState } from '../utils/types';

const PRESETS_PATH = '/presets.json';

function usePresets() {
  const [loadedPresets, setLoadedPresets] = useState<MazeState[]>();

  useEffect(() => {
    fetch(PRESETS_PATH)
      .then((response) => response.json())
      .then((data: MazeState[]) => setLoadedPresets(data))
      .catch((exc) => console.error(exc));
  }, []);

  const getRandomPreset = (): MazeState | void => {
    if (!loadedPresets) return;
    const idx = Math.floor(Math.random() * loadedPresets.length);
    return loadedPresets[idx];
  };

  return { loadedPresets, getRandomPreset };
}

export default usePresets;
