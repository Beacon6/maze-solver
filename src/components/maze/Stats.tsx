import { type SolverState } from '../../types';

type StatsProps = {
  solver: SolverState;
};

function Stats({ solver }: StatsProps) {
  const stats = [
    { label: 'Steps taken', value: solver.steps },
    { label: 'Cells visited', value: solver.seen.length },
    { label: 'Path length', value: solver.path.length },
  ];

  return (
    <section id="stats">
      <h2 className="heading">Stats</h2>
      <div className="text-sm">
        {stats.map(({ label, value }) => (
          <p key={label} className="flex justify-between py-1">
            {label} <span className="text-quartz">{value}</span>
          </p>
        ))}
      </div>
    </section>
  );
}

export default Stats;
