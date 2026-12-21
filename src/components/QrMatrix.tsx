interface QrMatrixProps {
  value: string;
  size?: number;
  className?: string;
}

/** Deterministic SVG QR-style verification matrix keyed off the certificate ID */
export function QrMatrix({ value, size = 96, className = '' }: QrMatrixProps) {
  const grid = 21;
  const cells: boolean[][] = Array.from({ length: grid }, () => Array(grid).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        cells[r0 + r][c0 + c] = edge || inner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, grid - 7);
  drawFinder(grid - 7, 0);

  // Timing patterns
  for (let i = 8; i < grid - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  // Deterministic hash from value
  let seed = 2166136261;
  for (let i = 0; i < value.length; i++) {
    seed ^= value.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= grid - 8;
      const inBottomLeft = r >= grid - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft || r === 6 || c === 6) continue;
      seed = Math.imul(seed ^ (r * 31 + c * 17), 1664525) + 1013904223;
      cells[r][c] = (seed >>> 24) % 2 === 0;
    }
  }

  const cellSize = 1;

  return (
    <div
      className={`inline-flex items-center justify-center bg-white p-2 rounded border border-light-outline-variant ${className}`}
      aria-label={`QR verification code for ${value}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${grid} ${grid}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect width={grid} height={grid} fill="#FFFFFF" />
        {cells.map((row, r) =>
          row.map((on, c) =>
            on ? (
              <rect
                key={`${r}-${c}`}
                x={c}
                y={r}
                width={cellSize}
                height={cellSize}
                fill="#0D4F3C"
              />
            ) : null,
          ),
        )}
      </svg>
    </div>
  );
}
