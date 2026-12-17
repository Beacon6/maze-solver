type StatsProps = {
  steps: number;
  pathLength: number;
};

function Stats({ steps, pathLength }: StatsProps) {
  return (
    <section id="stats">
      <h2 className="text-(--text-primary) text-sm text-center font-bold uppercase mb-3">Stats</h2>
      <div className="bg-white">
        <p>Steps: {steps}</p>
        <p>pathLength: {pathLength}</p>
      </div>
    </section>
  );
}

export default Stats;
