interface Point {
  x: number;
  y: number;
}

interface Props {
  from: Point;
  to: Point;
}

export function SvgElbowConnector({ from, to }: Props) {
  const midY = (from.y + to.y) / 2;

  const d = `
    M ${from.x} ${from.y}
    V ${midY}
    H ${to.x}
    V ${to.y}
  `;

  return (
    <path
      d={d}
      fill="none"
      stroke="#CBD5E0"
      strokeWidth={2}
    />
  );
}
