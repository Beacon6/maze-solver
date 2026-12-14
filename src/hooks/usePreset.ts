import { useEffect, useState } from 'react';

import { type MazeState } from '../utils/types';

const PRESETS_PATH = '/presets.json';

function usePreset() {
  const [presets, setPresets] = useState<MazeState[]>();

  useEffect(() => {
    fetch(PRESETS_PATH)
      .then((response) => response.json())
      .then((data: MazeState[]) => setPresets(data))
      .catch((exc) => console.error(exc));
  }, []);

  const getRandomPreset = (): MazeState | void => {
    if (!presets) return;
    const idx = Math.floor(Math.random() * presets.length);
    return presets[idx];
  };

  return { getRandomPreset };
}

export default usePreset;
