import { type Coordinates } from './types';

function compareCoordinates(coordsA: Coordinates | null, coordsB: Coordinates): boolean {
  return coordsA?.x === coordsB.x && coordsA?.y === coordsB.y;
}

async function sleep(ms: number): Promise<void> {
  return new Promise((res) => setTimeout(res, ms));
}

export { compareCoordinates, sleep };
