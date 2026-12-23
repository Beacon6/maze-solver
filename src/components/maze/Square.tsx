import { memo } from 'react';

import { type Coordinates, type EditMode } from '../../types';

type SquareProps = {
  x: number;
  y: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isPath: boolean;
  isSeen: boolean;
  editMode: EditMode;
  onEdit: (coords: Coordinates) => void;
};

type CellFlags = Pick<SquareProps, 'isStart' | 'isEnd' | 'isWall' | 'isPath' | 'isSeen'>;

function getVariant({ isStart, isEnd, isWall, isPath, isSeen }: CellFlags): string {
  switch (true) {
    case isStart:
      return 'square--start';
    case isEnd:
      return 'square--end';
    case isWall:
      return 'square--wall';
    case isPath:
      return 'square--path';
    case isSeen:
      return 'square--seen';
    default:
      return '';
  }
}

const Square = memo(function Square({
  x,
  y,
  isStart,
  isEnd,
  isWall,
  isPath,
  isSeen,
  editMode,
  onEdit,
}: SquareProps) {
  const position = { x: x, y: y };
  const variant = getVariant({ isStart, isEnd, isWall, isPath, isSeen });

  return (
    <button
      type="button"
      aria-label={`Cell ${x},${y}`}
      onClick={() => {
        if (editMode === 'setStart' || editMode === 'setEnd') {
          onEdit(position);
        }
      }}
      onMouseDown={(e) => {
        if (editMode === 'setWall' && e.button === 0) {
          onEdit(position);
        }
      }}
      onMouseEnter={(e) => {
        if (editMode === 'setWall' && e.buttons === 1) {
          onEdit(position);
        }
      }}
      className={'square ' + variant}
    />
  );
});

export default Square;
