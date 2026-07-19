type SceneProps = {
  className?: string;
};

export function FiberScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fiberBg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#062a36" />
          <stop offset="1" stopColor="#0d5566" />
        </linearGradient>
        <linearGradient id="fiberGlow" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop stopColor="#2ec4b6" stopOpacity="0" />
          <stop offset="0.5" stopColor="#2ec4b6" />
          <stop offset="1" stopColor="#2ec4b6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#fiberBg)" />
      <g opacity="0.2">
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1={40 + i * 48}
            x2="640"
            y2={40 + i * 48}
            stroke="#fff"
            strokeWidth="1"
          />
        ))}
      </g>
      <path
        d="M40 320 C160 120, 280 120, 400 240 C480 320, 560 280, 600 180"
        stroke="url(#fiberGlow)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M40 280 C180 80, 300 160, 420 200 C520 240, 560 120, 600 100"
        stroke="#1a9b8e"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M40 360 C200 220, 320 300, 440 280 C520 265, 560 200, 600 240"
        stroke="#7ee8dc"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      {[
        [120, 210],
        [280, 155],
        [400, 240],
        [520, 175],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="10" fill="#2ec4b6" opacity="0.35" />
          <circle cx={cx} cy={cy} r="4" fill="#fff" />
        </g>
      ))}
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        FIBER CORE
      </text>
    </svg>
  );
}

export function ServerScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="srvBg" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0a3d4d" />
          <stop offset="1" stopColor="#062a36" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#srvBg)" />
      {[0, 1, 2].map((col) => (
        <g key={col} transform={`translate(${80 + col * 180}, 70)`}>
          <rect
            width="140"
            height="280"
            rx="8"
            fill="#0b1c2c"
            stroke="#1a9b8e"
            strokeOpacity="0.4"
          />
          {Array.from({ length: 7 }).map((_, row) => (
            <g key={row} transform={`translate(12, ${18 + row * 36})`}>
              <rect width="116" height="26" rx="4" fill="#123848" />
              <circle cx="16" cy="13" r="4" fill="#2ec4b6">
                <animate
                  attributeName="opacity"
                  values="0.4;1;0.4"
                  dur={`${1.4 + row * 0.15}s`}
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx="30" cy="13" r="4" fill="#f5a524" opacity="0.7" />
              <rect
                x="48"
                y="9"
                width="52"
                height="8"
                rx="2"
                fill="#2ec4b6"
                opacity="0.35"
              />
            </g>
          ))}
        </g>
      ))}
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        SERVER STACK
      </text>
    </svg>
  );
}

export function RfScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rfBg" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#062a36" />
          <stop offset="1" stopColor="#0a4a58" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#rfBg)" />
      <path
        d="M0 340 L120 280 L220 300 L340 220 L460 260 L560 180 L640 210 L640 420 L0 420 Z"
        fill="#0b1c2c"
        opacity="0.45"
      />
      {/* Left tower */}
      <g transform="translate(110,120)">
        <rect x="28" y="40" width="8" height="200" fill="#9fd9d2" opacity="0.7" />
        <path d="M0 40 L32 0 L64 40 Z" fill="#2ec4b6" />
        <circle cx="32" cy="8" r="5" fill="#fff" />
      </g>
      {/* Right tower */}
      <g transform="translate(470,90)">
        <rect x="28" y="40" width="8" height="230" fill="#9fd9d2" opacity="0.7" />
        <path d="M0 40 L32 0 L64 40 Z" fill="#1a9b8e" />
        <circle cx="32" cy="8" r="5" fill="#fff" />
      </g>
      {/* Signal arcs */}
      {[1, 2, 3].map((n) => (
        <path
          key={n}
          d={`M170 ${140 - n * 12} Q320 ${80 - n * 18} 500 ${110 - n * 12}`}
          stroke="#2ec4b6"
          strokeWidth="2"
          opacity={0.55 - n * 0.1}
          strokeDasharray="6 8"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="0;-28"
            dur={`${2 + n * 0.3}s`}
            repeatCount="indefinite"
          />
        </path>
      ))}
      <circle cx="320" cy="160" r="8" fill="#2ec4b6" opacity="0.5" />
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        RF LINK
      </text>
    </svg>
  );
}

export function NetworkMeshScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="meshGlow" cx="50%" cy="45%" r="55%">
          <stop stopColor="#1a9b8e" stopOpacity="0.35" />
          <stop offset="1" stopColor="#062a36" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="#062a36" />
      <rect width="640" height="420" fill="url(#meshGlow)" />
      {[
        [80, 90],
        [200, 60],
        [340, 100],
        [480, 70],
        [560, 160],
        [120, 200],
        [260, 220],
        [400, 190],
        [520, 250],
        [160, 320],
        [320, 300],
        [460, 340],
        [580, 300],
      ].map(([x, y], i, arr) => (
        <g key={i}>
          {arr.slice(i + 1).map(([x2, y2], j) => {
            const dist = Math.hypot(x2 - x, y2 - y);
            if (dist > 180) return null;
            return (
              <line
                key={j}
                x1={x}
                y1={y}
                x2={x2}
                y2={y2}
                stroke="#2ec4b6"
                strokeOpacity={0.25}
                strokeWidth="1.2"
              />
            );
          })}
          <circle cx={x} cy={y} r="5" fill="#2ec4b6" />
          <circle cx={x} cy={y} r="11" fill="#2ec4b6" opacity="0.15" />
        </g>
      ))}
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        WAN / LAN MESH
      </text>
    </svg>
  );
}

export function TeamScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="640" height="420" fill="#0a3d4d" />
      <circle cx="480" cy="80" r="120" fill="#1a9b8e" opacity="0.15" />
      <rect x="60" y="90" width="320" height="220" rx="12" fill="#062a36" />
      <rect x="80" y="110" width="280" height="140" rx="6" fill="#0b1c2c" />
      {/* chart lines */}
      <polyline
        points="100,220 150,180 200,195 250,150 300,165 340,130"
        stroke="#2ec4b6"
        strokeWidth="3"
        fill="none"
      />
      <rect x="80" y="265" width="60" height="10" rx="2" fill="#1a9b8e" opacity="0.5" />
      <rect x="150" y="265" width="90" height="10" rx="2" fill="#2ec4b6" opacity="0.35" />
      {/* people silhouettes */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${420 + i * 55}, 200)`}>
          <circle cx="20" cy="20" r="18" fill="#9fd9d2" opacity={0.85 - i * 0.15} />
          <path
            d="M0 90 C0 55, 40 55, 40 90"
            fill="#2ec4b6"
            opacity={0.7 - i * 0.12}
          />
        </g>
      ))}
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        GROW WITH US
      </text>
    </svg>
  );
}

export function ContactScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#062a36" />
          <stop offset="1" stopColor="#0a4a58" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#mapBg)" />
      {/* stylized Mumbai peninsula silhouette */}
      <path
        d="M180 60 C240 80, 280 140, 300 200 C320 280, 340 340, 300 380 L220 390 C200 320, 160 240, 140 180 C120 120, 140 70, 180 60 Z"
        fill="#1a9b8e"
        opacity="0.25"
        stroke="#2ec4b6"
        strokeWidth="2"
      />
      <path
        d="M300 200 C380 180, 460 200, 520 240 C500 300, 440 340, 360 350 C320 320, 300 260, 300 200 Z"
        fill="#0b1c2c"
        opacity="0.5"
        stroke="#9fd9d2"
        strokeWidth="1.5"
      />
      {/* pin */}
      <g transform="translate(340, 240)">
        <circle cx="0" cy="0" r="28" fill="#2ec4b6" opacity="0.25">
          <animate
            attributeName="r"
            values="22;36;22"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </circle>
        <path
          d="M0 -22 C12 -22 20 -10 20 0 C20 14 0 34 0 34 C0 34 -20 14 -20 0 C-20 -10 -12 -22 0 -22 Z"
          fill="#2ec4b6"
        />
        <circle cx="0" cy="-4" r="6" fill="#fff" />
      </g>
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        MUMBAI · GHATKOPAR
      </text>
      <text
        x="40"
        y="380"
        fill="#fff"
        fontSize="18"
        fontFamily="system-ui,sans-serif"
        opacity="0.8"
      >
        Visit our office
      </text>
    </svg>
  );
}

export function SecurityScene({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="640" height="420" fill="#062a36" />
      <circle cx="320" cy="200" r="110" fill="#1a9b8e" opacity="0.12" />
      <path
        d="M320 90 L420 130 V210 C420 270 370 320 320 340 C270 320 220 270 220 210 V130 Z"
        fill="#0b1c2c"
        stroke="#2ec4b6"
        strokeWidth="3"
      />
      <rect x="292" y="185" width="56" height="70" rx="8" fill="#2ec4b6" opacity="0.85" />
      <path
        d="M310 185 V165 C310 148 330 148 330 165 V185"
        stroke="#9fd9d2"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* camera */}
      <g transform="translate(480,100)">
        <rect width="90" height="50" rx="8" fill="#123848" stroke="#2ec4b6" />
        <circle cx="45" cy="25" r="14" fill="#062a36" stroke="#2ec4b6" strokeWidth="3" />
        <circle cx="45" cy="25" r="5" fill="#2ec4b6" />
        <rect x="20" y="50" width="12" height="40" fill="#1a9b8e" opacity="0.6" />
      </g>
      <text
        x="40"
        y="48"
        fill="#9fd9d2"
        fontSize="14"
        fontFamily="system-ui,sans-serif"
        letterSpacing="3"
      >
        SECURITY · CCTV
      </text>
    </svg>
  );
}
