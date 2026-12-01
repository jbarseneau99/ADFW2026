export function TileArt({ id }: { id: "hotel" | "desert" | "flight" | "adfw" }) {
  if (id === "hotel") {
    return (
      <svg className="art" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="skyH" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d3d52" />
            <stop offset="0.55" stopColor="#d7b07a" />
            <stop offset="1" stopColor="#8c4e34" />
          </linearGradient>
        </defs>
        <rect width="800" height="1000" fill="url(#skyH)" />
        <rect x="250" y="180" width="220" height="520" fill="#f6f1e7" opacity="0.92" />
        {Array.from({ length: 10 }, (_, index) => (
          <rect key={index} x={268 + index * 18} y="200" width="6" height="480" fill="#1c1916" opacity="0.45" />
        ))}
        <path d="M0 760h800v240H0z" fill="#163246" />
        <path d="M0 760c120 40 200-20 320 10s220 30 480-20v20H0z" fill="#c6a36a" opacity="0.35" />
      </svg>
    );
  }
  if (id === "desert") {
    return (
      <svg className="art" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="1000" fill="#e7c49a" />
        <rect width="800" height="460" fill="#f6e2c4" />
        <circle cx="620" cy="180" r="54" fill="#c46b4a" />
        <path d="M0 620c140-120 230-40 360-90s180-20 440 70v400H0z" fill="#c9895a" />
        <path d="M0 760c180-90 260-20 420-70s200 10 380 60v250H0z" fill="#a8683e" />
        <path d="M300 690h200v40H300z" fill="#f6f1e7" />
        <path d="M330 640h140v50H330z" fill="#fbf8f3" />
      </svg>
    );
  }
  if (id === "flight") {
    return (
      <svg className="art" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="800" height="1000" fill="#d5e0e8" />
        <rect y="700" width="800" height="300" fill="#b7c6b4" />
        <path d="M70 560h520c40 0 70-18 90-18 36 0 52 22 40 36l-70 8H150l-80 18-40-10 40-20z" fill="#f7f3ea" />
        <path d="M250 548l70-70h70l-40 70z" fill="#c6a36a" />
        <path d="M560 500l70 40-20 18-60-28z" fill="#1c1916" />
        <path d="M300 574l40 70h-50z" fill="#e7d3a8" />
      </svg>
    );
  }
  return (
    <svg className="art" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="1000" fill="#1e3a5c" />
      <path d="M180 760c40-220 70-300 90-300s40 80 70 300" fill="none" stroke="#f6f1e7" strokeWidth="18" />
      <path d="M330 760c30-180 50-250 70-250s30 70 60 250" fill="none" stroke="#f6f1e7" strokeWidth="14" />
      <path d="M470 760c24-140 40-190 52-190s22 50 40 190" fill="none" stroke="#c6a36a" strokeWidth="12" />
      <ellipse cx="400" cy="820" rx="120" ry="28" fill="none" stroke="#f6f1e7" strokeWidth="6" />
    </svg>
  );
}
