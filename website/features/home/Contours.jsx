// Original vector landscape. The skyline stays anchored to the calendar on wide screens.
export default function Landscape({ compact = false } = {}) {
  return (
    <svg
      className={compact ? "summit" : "landscape"}
      aria-hidden="true"
      viewBox={compact ? "308 0 568 340" : "0 0 1440 340"}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="snow" x2="0" y2="1">
          <stop stopColor="var(--snow)" />
          <stop offset="1" stopColor="var(--mist)" />
        </linearGradient>
        <linearGradient id="shadow" x2="0" y2="1">
          <stop stopColor="var(--ridge)" />
          <stop offset="1" stopColor="var(--mist)" />
        </linearGradient>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="var(--sun)" />
          <stop offset="1" stopColor="var(--glow)" />
        </linearGradient>
        <path
          id="pine"
          d="M0 0l-3 10 1-1-3 7 2-1-4 8 3-1-5 9 8-1v4h2v-4l8 1-5-9 3 1-4-8 2 1-3-7 1 1z"
        />
      </defs>
      <circle cx="553" cy="139" r="57" fill="url(#sunset)" />
      <g
        className="birds"
        fill="none"
        stroke="var(--ridge)"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M481 95q7 0 10 5 1-6 9-8M454 117q5-1 8 3 1-4 6-6M510 69q4 0 7 3 2-5 7-5" />
      </g>
      <g className="stars" fill="var(--snow)">
        {[
          [420, 95],
          [483, 139],
          [543, 43],
          [699, 61],
          [746, 113],
          [1210, 75],
          [1320, 150],
          [1410, 44],
          [485, 67],
          [624, 25],
        ].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1} />
        ))}
      </g>
      <path
        fill="var(--mist)"
        d="M0 197l56 21 29-5 77 35 125 3 79-36 42 6 35-19 21 1 38-37 41 21 54-14 105-45 62 37 223 45 114-59 85 50 128-59 19 7 42-28 65 43V340H0Z"
      />
      <path
        fill="url(#snow)"
        d="M295 287l91-43 18-3 37-15 36-27 13-3 21-22 15 5 14-5 23-24 11-5 8-13 10-5 22-26 13-4 16-26 13 15 6 14 19 8 20 28 17 1 20-18 26 34 14 5 13 16 42 20 35 51 110 55Z"
      />
      <path
        fill="url(#shadow)"
        d="M643 71l13 15 6 14 19 8 20 28 17 1 20-18 26 34 14 5 13 16 42 20 35 51 110 55H292l94-56 18-3 37-15 36-27 13-3 21-22-6 18 12-3-20 23 48-25 25-24 18-9 6-11 21-23-7 21 14-12-19 32 18-14-10 30 27-35-5-14 9-17-4-12z"
      />
      <path
        fill="url(#snow)"
        d="M643 71l6 31 13 16 9 19 13 9-14-9-12-16-6 12-3-21-7-11zm95 48-7 22-18 17 9-5-19 25 29-19 1-10 8-6 11 12-11-19zm-151 56-30 40 23-19-8 16 28-31-19 14zm60-10 14 17 8 25-12-13-3-16z"
      />
      <path
        fill="url(#snow)"
        d="M1140 275l93-76 34-12 17-20 12-5 29-43 13 13 18 7 32 38 52-25v170z"
      />
      <path
        fill="url(#shadow)"
        d="M1325 119l13 13 18 7 32 38 52-25v188h-300l97-80 30-39 38-45-11 25 28-28-6 20 18-11-11-15 7-14z"
      />
      <path
        fill="var(--back-hill)"
        d="M0 222l54 21 51 9 59 23 138 13 51-5 48-17 71-9 59-26 39 3 83-35 36 6 67-14 99 33 258 33 147-19 84-32 29-2 67-28v164H0Z"
      />
      <path
        fill="var(--hill)"
        d="M0 252l46 18 66 5 110 36 148-15 116-5 62-21 75-11 53-26 54-13 65-3 62-19 92 28 227 67 133-37 51-7 80-34v125H0Z"
      />
      <path
        fill="var(--pine)"
        d="M0 282q65 4 108 21t142 37H0zm400 58 176-22 53-17 30-2 78-29 53-3 78-26 102 47 163 42 100-21 118-25 89-30v86Z"
      />
      <g fill="var(--pine)">
        {Array.from({ length: 46 }, (_, i) => {
          const x = i * 4.6;
          const scale = 0.28 + ((i * 17) % 13) / 16;
          return (
            <use
              key={i}
              href="#pine"
              transform={`translate(${1440 - x} ${265 + x * 0.255 - 31 * scale}) scale(${scale})`}
            />
          );
        })}
      </g>
    </svg>
  );
}
