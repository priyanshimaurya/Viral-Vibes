export default function TransitArt({ variant = 'hood', label = 'VIRAL VIBES' }) {
  return (
    <svg viewBox="0 0 400 250" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="vv-art-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#081533" />
          <stop offset="100%" stopColor="#142c63" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#vv-art-bg)" />
      <circle cx="318" cy="60" r="68" fill="#ffd000" opacity="0.14" />
      <line x1="20" y1="205" x2="380" y2="205" stroke="rgba(255,255,255,0.18)" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M88 178 L104 124 L296 124 L310 178 Z"
        fill="#1e3a78"
        stroke="#8fb3ff"
        strokeWidth="2.5"
      />
      <path
        d="M104 124 L118 68 Q126 52 156 52 L254 52 Q284 52 296 86 L306 124 Z"
        fill="#ffd000"
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <text x="200" y="88" textAnchor="middle" fill="#081533" fontSize="13.5" fontWeight="800">
        {variant === 'sticker' ? 'AUTO VINYL STICKERS' : 'AUTO HOOD BRANDING'}
      </text>
      <text x="200" y="107" textAnchor="middle" fill="#081533" fontSize="9.5" fontWeight="700">
        VIRAL VIBES • {label.toUpperCase()}
      </text>
      <circle cx="130" cy="186" r="21" fill="#081533" stroke="#ffffff" strokeWidth="4" />
      <circle cx="130" cy="186" r="7" fill="#ffd000" />
      <circle cx="278" cy="186" r="21" fill="#081533" stroke="#ffffff" strokeWidth="4" />
      <circle cx="278" cy="186" r="7" fill="#ffd000" />
    </svg>
  );
}
