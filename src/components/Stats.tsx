import { type SolverState } from '../utils/types';

type StatsProps = {
  solver: SolverState;
};

function Stats({ solver }: StatsProps) {
  return (
    <section id="stats">
      <h2 className="text-(--text-primary) text-sm text-center font-bold uppercase mb-3">Stats</h2>
      <div className="stats-container">
        <p>Steps taken: {solver.steps}</p>
        <p>Cells visited: {solver.seen.length}</p>
        <p>Path length: {solver.path.length}</p>
      </div>
    </section>
  );
}

export default Stats;
