import { memo } from 'react';

const Navbar = memo(function Navbar() {
  const appTitle = 'Maze Solver';
  const githubUrl = 'https://github.com/Beacon6/maze-solver';

  return (
    <nav className="flex items-center justify-between">
      <a href="/" className="text-(--text-primary) text-2xl font-bold">
        {appTitle}
      </a>
      <a href={githubUrl} className="social-button" aria-label="View source on GitHub">
        <img src="/github.svg" alt="" />
      </a>
    </nav>
  );
});

export default Navbar;
