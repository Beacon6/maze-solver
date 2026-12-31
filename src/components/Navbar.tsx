import { memo } from 'react';

const Navbar = memo(function Navbar() {
  const appTitle = 'Maze Solver';
  const githubUrl = 'https://github.com/Beacon6/maze-solver';

  return (
    <nav className="flex items-center justify-between max-w-5xl mx-auto px-5 py-4">
      <a
        href={import.meta.env.BASE_URL}
        className="text-yellow font-bold transition-colors hover:text-white"
      >
        {appTitle}
      </a>
      <a
        href={githubUrl}
        className="opacity-25 transition-opacity hover:opacity-100"
        aria-label="View source on GitHub"
      >
        <img src={`${import.meta.env.BASE_URL}github.svg`} alt="" className="size-6" />
      </a>
    </nav>
  );
});

export default Navbar;
