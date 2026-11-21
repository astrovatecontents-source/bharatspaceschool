const PATH = "M -40 760 C 260 700, 420 560, 620 420 S 980 120, 1500 -40";

export function RocketTrajectory() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Orbital rings */}
      <div className="absolute -right-48 -top-48 size-[720px] rounded-full border border-accent/10" />
      <div className="absolute -right-24 -top-24 size-[480px] rounded-full border border-dashed border-primary/15 animate-orbit" />
      <div className="absolute -right-72 -top-72 size-[960px] rounded-full border border-accent/5 animate-orbit-reverse">
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-accent shadow-cyan" />
      </div>

      <svg className="absolute inset-0 size-full" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="trail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="55%" stopColor="var(--primary)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path d={PATH} fill="none" stroke="url(#trail)" strokeWidth="2" className="trajectory-draw" />
        <path d={PATH} fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1" className="trajectory-path" />
        <path
          d="M -40 820 C 400 760, 700 640, 1000 520 S 1300 360, 1500 300"
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity="0.07"
          strokeWidth="1"
          className="trajectory-path"
        />
        <g style={{ offsetPath: `path("${PATH}")` }} className="rocket-fly">
          <g transform="rotate(90)">
            <ellipse cx="0" cy="22" rx="5" ry="16" fill="var(--primary)" opacity="0.8" />
            <ellipse cx="0" cy="16" rx="3" ry="8" fill="var(--primary-glow)" />
            <path d="M0 -18 C 6 -10, 7 0, 6 10 L -6 10 C -7 0, -6 -10, 0 -18 Z" fill="var(--foreground)" />
            <path d="M-6 4 L -11 13 L -6 11 Z M 6 4 L 11 13 L 6 11 Z" fill="var(--accent)" />
            <circle cx="0" cy="-4" r="2.2" fill="var(--accent)" />
          </g>
        </g>
      </svg>
    </div>
  );
}
