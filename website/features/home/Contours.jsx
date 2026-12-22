// Static contour lines frame the demo without taking focus from the controls.
export default function Contours() {
  return (
    <svg
      className="contours"
      viewBox="0 0 700 600"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      {Array.from({ length: 38 }, (_, i) => (
        <path
          key={i}
          d={`M -60 ${265 + i * 10}
          C 90 ${270 + i * 8}, ${22 + i * 3} ${108 + i * 9}, 206 ${126 + i * 9}
          S ${443 - i * 3} ${-65 + i * 18}, 535 ${43 + i * 11}
          S ${571 + i * 3} ${149 + i * 13}, 780 ${33 + i * 15}`}
        />
      ))}
    </svg>
  );
}
