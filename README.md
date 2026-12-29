# Maze Solver

Build a maze, then watch it being solved step by step.

## Usage

1. Choose a grid size (up to 32×32) and click **Create maze**, or click **Load preset** to open a random ready-made
   maze.
2. Edit the maze:
   - **Start** / **End**: click a cell to place the start or end point.
   - **Walls**: click a cell or drag across several to draw walls. Do the same on existing walls to remove them.
3. Click **Solve**. The button turns green if a path was found, and red if there is no path or the start or end point is
   missing.

## Available solvers

- **Depth-first search (DFS)**: finds a path if one exists, but not necessarily the shortest one.

## Running

The Docker image builds the app and serves it with nginx:

```sh
docker build -t maze-solver .
docker run --rm -p 8080:80 maze-solver
```

## Adding a preset

Add an entry to `public/presets.json`. Coordinates start at 0 in the top-left corner:

```json
{
  "size": {
    "width": 3,
    "height": 3
  },
  "start": {
    "x": 0,
    "y": 0
  },
  "end": {
    "x": 2,
    "y": 2
  },
  "walls": [
    {
      "x": 1,
      "y": 1
    }
  ]
}
```

## Credits

- Color theme: [Gruber Darker](https://github.com/rexim/gruber-darker-theme)
