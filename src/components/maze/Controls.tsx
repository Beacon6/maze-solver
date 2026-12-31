import Button, { type ButtonVariant } from '../ui/Button';
import Radio from '../ui/Radio';
import { type EditMode, type SolverStatus } from '../../types';

type ControlsProps = {
  editMode: EditMode;
  solverStatus: SolverStatus;
  onChange: (mode: EditMode) => void;
  onSolve: () => void;
  onClear: () => void;
  onReset: () => void;
  onNewMaze: () => void;
};

function determineVariant(status: SolverStatus): ButtonVariant {
  if (status === 'finishedWithSuccess') return 'success';
  if (status === 'finishedWithFailure') return 'error';
  return 'primary';
}

function Controls({
  editMode,
  solverStatus,
  onChange,
  onSolve,
  onClear,
  onReset,
  onNewMaze,
}: ControlsProps) {
  const modes: { label: string; value: EditMode }[] = [
    { label: 'Start', value: 'setStart' },
    { label: 'End', value: 'setEnd' },
    { label: 'Walls', value: 'setWall' },
  ];

  return (
    <section id="controls">
      <h2 className="heading">Controls</h2>
      <div className="grid gap-2">
        <div className="grid grid-cols-3 gap-2">
          {modes.map((m) => (
            <Radio
              key={m.value}
              value={m.value}
              label={m.label}
              checked={editMode === m.value}
              disabled={solverStatus === 'solving'}
              onChange={() => onChange(m.value)}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            text="Solve"
            variant={determineVariant(solverStatus)}
            onClick={onSolve}
            disabled={solverStatus === 'solving'}
          />
          <Button
            text="Clear"
            variant="danger"
            onClick={onClear}
            disabled={solverStatus === 'solving'}
          />
        </div>
        <div className="grid gap-2">
          <Button
            text="Reset solution"
            variant="danger"
            onClick={onReset}
            disabled={solverStatus === 'idle' || solverStatus === 'solving'}
          />
          <Button
            text="New maze"
            variant="secondary"
            onClick={onNewMaze}
            disabled={solverStatus === 'solving'}
          />
        </div>
      </div>
    </section>
  );
}

export default Controls;
