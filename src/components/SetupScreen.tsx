import Button from './ui/Button';
import InputField from './ui/InputField';
import usePresets from '../hooks/usePresets';
import { type MazeState, type Size } from '../types';

const MIN_WIDTH = 2;
const DEFAULT_WIDTH = 10;
const MAX_WIDTH = 24;
const MIN_HEIGHT = 2;
const DEFAULT_HEIGHT = 10;
const MAX_HEIGHT = 24;

type SetupScreenProps = {
  onSubmit: (size: Size) => void;
  onPreset: (preset: MazeState) => void;
};

function validateSize(size: Size): boolean {
  const { width, height } = size;
  const isValid =
    Number.isInteger(width) &&
    Number.isInteger(height) &&
    MIN_WIDTH <= width &&
    width <= MAX_WIDTH &&
    MIN_HEIGHT <= height &&
    height <= MAX_HEIGHT;

  if (!isValid) console.error('Invalid maze size:', size);
  return isValid;
}

function SetupScreen({ onSubmit, onPreset }: SetupScreenProps) {
  const { loadedPresets, getRandomPreset } = usePresets();

  const handleSubmit = (formData: FormData): void => {
    const size = {
      width: formData.get('width') ? Number(formData.get('width')) : DEFAULT_WIDTH,
      height: formData.get('height') ? Number(formData.get('height')) : DEFAULT_HEIGHT,
    };

    if (!validateSize(size)) return;
    onSubmit(size);
  };

  const handlePreset = (): void => {
    const preset = getRandomPreset();
    if (!preset) return;
    onPreset(preset);
  };

  return (
    <section id="setup-screen" className="max-w-md mx-auto p-5">
      <h1 className="text-(--text-primary) text-xl font-bold">Create maze</h1>
      <p className="text-(--text-secondary) text-sm mt-2">
        Choose the dimensions for your editable maze grid.
      </p>
      <div className="grid mt-4 gap-2">
        <form action={handleSubmit} className="grid gap-4">
          <InputField
            text="Width"
            minValue={MIN_WIDTH}
            maxValue={MAX_WIDTH}
            placeholder={DEFAULT_WIDTH.toString()}
          />
          <InputField
            text="Height"
            minValue={MIN_HEIGHT}
            maxValue={MAX_HEIGHT}
            placeholder={DEFAULT_HEIGHT.toString()}
          />
          <Button text="Create maze" variant="primary" type="submit" />
        </form>
        <Button
          text="Load preset"
          variant="secondary"
          disabled={!loadedPresets || loadedPresets.length === 0}
          onClick={handlePreset}
        />
      </div>
    </section>
  );
}

export default SetupScreen;
