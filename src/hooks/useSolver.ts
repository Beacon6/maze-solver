import { useCallback, useState } from 'react';

import dfs from '../solvers/dfs';
import { sleep } from '../utils';
import { type MazeState, type SolverState, type SolverStatus } from '../types';

const DEFAULT_SOLVER_STATUS: SolverStatus = 'idle';
const DELAY_BETWEEN_STEPS_MS = 25;

const createInitialSolverState = (): SolverState => ({ steps: 0, path: [], seen: [] });

function useSolver(maze: MazeState) {
  const [solverState, setSolverState] = useState<SolverState>(createInitialSolverState);
  const [solverStatus, setSolverStatus] = useState<SolverStatus>(DEFAULT_SOLVER_STATUS);

  const onStep = async (solver: SolverState): Promise<void> => {
    setSolverState({
      ...solver,
      path: [...solver.path],
      seen: [...solver.seen],
    });
    await sleep(DELAY_BETWEEN_STEPS_MS);
  };

  const solve = async (): Promise<void> => {
    setSolverStatus('solving');
    const workingSolverState = createInitialSolverState();

    await dfs(maze, workingSolverState, onStep)
      .then((found) => setSolverStatus(found ? 'finishedWithSuccess' : 'finishedWithFailure'))
      .catch((exc) => {
        setSolverStatus('finishedWithFailure');
        console.error(exc);
      });
  };

  const resetSolver = useCallback((): void => {
    setSolverState(createInitialSolverState());
    setSolverStatus('idle');
  }, []);

  return { solve, resetSolver, solverState, solverStatus };
}

export default useSolver;
