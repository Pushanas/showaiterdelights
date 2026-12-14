interface GeometricMotifProps {
  light?: boolean;
}

export function GeometricMotif({ light = false }: GeometricMotifProps) {
  const gold = '#B38B4D';
  const primary = light ? '#FAF6F0' : '#7A1C2E';

  return (
    <svg
      width="30"
      height="10"
      viewBox="0 0 30 10"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <polygon points="5,1 9,9 1,9" fill={gold} />
      <polygon points="15,1 19,9 11,9" fill={primary} />
      <polygon points="25,1 29,9 21,9" fill={gold} />
    </svg>
  );
}
