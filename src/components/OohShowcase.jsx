import { useState } from 'react';

const OOH_FORMATS_CREATIVE = [
  {
    id: 'hoardings',
    tag: 'JUNCTION DOMINANCE',
    title: 'Hoardings & Billboards',
    detail: 'High-impact prime city junctions, flyovers & national highways.',
    zone: 'billboard',
  },
  {
    id: 'bus',
    tag: 'MEGA ROUTE REACH',
    title: 'Bus Advertising',
    detail: 'City & state buses—Conductor Side, Driver Side & Back Panel wraps.',
    zone: 'bus',
  },
  {
    id: 'auto',
    tag: 'HYPERLOCAL STREET',
    title: 'Auto Rickshaw Branding',
    detail: '50+ cities, 10K+ rickshaws with Auto Hood & Vinyl Sticker ads.',
    zone: 'auto',
  },
  {
    id: 'tempo',
    tag: 'MOBILE ROAD SHOW',
    title: 'Tempo & Road Show Vans',
    detail: 'GPS-tracked branded tempos & display vans across city markets.',
    zone: 'tempo',
  },
  {
    id: 'erickshaw',
    tag: 'METRO FEEDER FLEET',
    title: 'E-Rickshaw & Stepney Ads',
    detail: 'Full e-rickshaw canopy wraps, side panels & rear stepney covers.',
    zone: 'erickshaw',
  },
  {
    id: 'car',
    tag: '24/7 CAB NETWORK',
    title: 'Car & Cab Branding',
    detail: 'Pan-India commercial cab door, boot & side vinyl branding.',
    zone: 'car',
  },
  {
    id: 'shelters',
    tag: 'DAILY COMMUTERS',
    title: 'Metro & Bus Shelters',
    detail: 'Backlit panels capturing long commuter dwell-time every day.',
    zone: 'shelter',
  },
  {
    id: 'mall',
    tag: 'PREMIUM AUDIENCE',
    title: 'Mall & Airport Branding',
    detail: 'Atrium pillars, baggage zones & high-spend shopper corridors.',
    zone: 'mall',
  },
  {
    id: 'wall',
    tag: 'HIGHWAY & RURAL',
    title: 'Wall Painting Ads',
    detail: 'Lakhs of sq. ft. painted along highways, towns & main market walls.',
    zone: 'wall',
  },
  {
    id: 'led',
    tag: 'DYNAMIC MOTION',
    title: 'LED & Digital Screens',
    detail: 'Bright animated digital screens across bustling urban centers.',
    zone: 'led',
  },
];

function OohIcon({ id }) {
  if (id === 'hoardings') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="13" rx="2.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M16 19v8M11 27h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'bus') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="3" y="8" width="26" height="13" rx="3" stroke="currentColor" strokeWidth="2.2" />
        <path d="M3 15h26" stroke="currentColor" strokeWidth="2" />
        <circle cx="9.5" cy="23.5" r="2.2" fill="currentColor" />
        <circle cx="22.5" cy="23.5" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'auto') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M6 21L8 11c.5-2 2-3 4-3h8c2.8 0 4.5 1.5 5.2 4.5L26 21H6Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="10.5" cy="23.5" r="2.2" fill="currentColor" />
        <circle cx="22" cy="23.5" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'tempo') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="3" y="9" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M20 13h5.5L29 17.5V21h-9V13Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="9" cy="23.5" r="2.2" fill="currentColor" />
        <circle cx="24" cy="23.5" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'erickshaw') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M5 10h20l2 11H5V10Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M5 15h21" stroke="currentColor" strokeWidth="2" />
        <circle cx="10" cy="23.5" r="2.2" fill="currentColor" />
        <circle cx="23" cy="23.5" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'car') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M4 18l3-6.5C7.6 10.2 8.8 9.5 10.2 9.5h11.6c1.4 0 2.6.7 3.2 2L28 18v4H4v-4Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="9.5" cy="23.5" r="2.2" fill="currentColor" />
        <circle cx="22.5" cy="23.5" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'shelters') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M5 10h22v14H5z" stroke="currentColor" strokeWidth="2.2" />
        <path d="M3 10l13-4 13 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="19" y="13" width="5" height="8" rx="1" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'mall') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M6 26V9l10-4 10 4v17H6Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M12 26v-6h8v6M11 13h3M18 13h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'wall') {
    return (
      <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="4" y="7" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M4 13h24M4 19h24M12 7v6M20 13v6M12 19v6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
      <rect x="5" y="6" width="22" height="15" rx="2.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 26h8M16 21v5M13 11l6 2.5-6 2.5V11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" />
    </svg>
  );
}

export default function OohShowcase() {
  const [activeId, setActiveId] = useState('hoardings');
  const activeFormat =
    OOH_FORMATS_CREATIVE.find((f) => f.id === activeId) || OOH_FORMATS_CREATIVE[0];

  return (
    <div className="ooh-block">
      <div className="ooh-header-row reveal-item">
        <div>
          <p className="eyebrow">Out-Of-Home &amp; Transit Advertising</p>
          <h3>Bus, Tempo, Auto, E-Rickshaw, Car, Wall &amp; Highway OOH</h3>
          <p className="section-lead">
            Dominate every street corner, mall &amp; airport hub, roadside wall, and 4-lane highway — hover or click any format to highlight it on our live scene.
          </p>
        </div>
        <div className="ooh-live-pill">
          <span className="ooh-live-dot" aria-hidden="true" />
          Active Zone: <strong>{activeFormat.title}</strong>
        </div>
      </div>

      {/* Full-View 4-Lane City Road & Roadside OOH Stage (Zero Cropping) */}
      <div className="ooh-stage reveal-item reveal-zoom" aria-hidden="true">
        {/* Desktop Stage (1200x420) */}
        <svg viewBox="0 0 1200 420" className="ooh-skyline-svg ooh-stage-desktop" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="ooh-sky-real" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#081533" />
              <stop offset="65%" stopColor="#122b63" />
              <stop offset="100%" stopColor="#1c3b7a" />
            </linearGradient>
            <linearGradient id="ooh-asphalt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262c36" />
              <stop offset="50%" stopColor="#1c2129" />
              <stop offset="100%" stopColor="#161a22" />
            </linearGradient>
            <linearGradient id="beam-right" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255, 224, 102, 0.55)" />
              <stop offset="100%" stopColor="rgba(255, 224, 102, 0)" />
            </linearGradient>
            <linearGradient id="beam-left" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 224, 102, 0.55)" />
              <stop offset="100%" stopColor="rgba(255, 224, 102, 0)" />
            </linearGradient>
          </defs>

          {/* City Sky */}
          <rect width="1200" height="206" fill="url(#ooh-sky-real)" />

          {/* Background Skyline */}
          <g fill="#0e2048">
            <rect x="15" y="85" width="70" height="121" rx="3" />
            <rect x="195" y="65" width="75" height="141" rx="3" />
            <rect x="395" y="75" width="80" height="131" rx="3" />
            <rect x="655" y="60" width="85" height="146" rx="3" />
            <rect x="900" y="70" width="80" height="136" rx="3" />
            <rect x="1110" y="80" width="75" height="126" rx="3" />
          </g>

          {/* Roadside Green Trees */}
          <g>
            <circle cx="230" cy="176" r="18" fill="#15803d" />
            <circle cx="248" cy="182" r="14" fill="#16a34a" />
            <rect x="234" y="186" width="6" height="20" fill="#78350f" />
            <circle cx="672" cy="178" r="17" fill="#15803d" />
            <rect x="669" y="188" width="6" height="18" fill="#78350f" />
            <circle cx="922" cy="176" r="18" fill="#15803d" />
            <rect x="919" y="188" width="6" height="18" fill="#78350f" />
          </g>

          {/* 1. Hoarding / Billboard (x: 35..205) */}
          <g className={`ooh-zone ${activeFormat.zone === 'billboard' ? 'is-lit' : ''}`}>
            <rect x="35" y="20" width="170" height="68" rx="6" className="zone-screen" />
            <rect x="114" y="88" width="12" height="118" fill="#475569" />
            <text x="120" y="49" textAnchor="middle" className="zone-title">YOUR BRAND HERE</text>
            <text x="120" y="68" textAnchor="middle" className="zone-sub">HOARDING OOH</text>
          </g>

          {/* 2. Metro & Bus Shelter (x: 268..422) */}
          <g className={`ooh-zone ${activeFormat.zone === 'shelter' ? 'is-lit' : ''}`}>
            <path d="M268 126h148l10 12H258l10-12Z" fill="#334155" />
            <rect x="275" y="138" width="134" height="68" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <rect x="284" y="148" width="66" height="46" rx="3" fill="#0f172a" />
            <rect x="360" y="145" width="40" height="54" rx="3" className="zone-screen" />
            <text x="380" y="166" textAnchor="middle" className="zone-mini">YOUR</text>
            <text x="380" y="177" textAnchor="middle" className="zone-mini">BRAND</text>
            <text x="380" y="188" textAnchor="middle" className="zone-mini">HERE</text>
          </g>

          {/* 3. Mall & Airport Complex (x: 452..648) */}
          <g className={`ooh-zone ${activeFormat.zone === 'mall' ? 'is-lit' : ''}`}>
            <rect x="452" y="42" width="196" height="164" rx="6" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
            {/* Control Tower / Mall Dome Accent */}
            <rect x="526" y="18" width="48" height="24" rx="4" fill="#334155" />
            <rect x="468" y="56" width="164" height="46" rx="5" className="zone-screen" />
            <text x="550" y="77" textAnchor="middle" className="zone-title">YOUR BRAND HERE</text>
            <text x="550" y="94" textAnchor="middle" className="zone-sub">MALL &amp; AIRPORT</text>
            {/* Glass Doors & Windows */}
            <rect x="472" y="114" width="46" height="92" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
            <rect x="527" y="114" width="46" height="92" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
            <rect x="582" y="114" width="46" height="92" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          </g>

          {/* 4. Wall Painting Advertising (x: 695..900) */}
          <g className={`ooh-zone ${activeFormat.zone === 'wall' ? 'is-lit' : ''}`}>
            {/* Brick/Concrete Roadside Wall */}
            <rect x="695" y="110" width="205" height="96" rx="3" fill="#9a3412" stroke="#fdba74" strokeWidth="2" />
            <line x1="695" y1="126" x2="900" y2="126" stroke="#7c2d12" strokeWidth="2" />
            <line x1="695" y1="190" x2="900" y2="190" stroke="#7c2d12" strokeWidth="2" />
            <rect x="708" y="122" width="179" height="68" rx="4" className="zone-screen" />
            <text x="797" y="151" textAnchor="middle" className="zone-title">YOUR BRAND HERE</text>
            <text x="797" y="171" textAnchor="middle" className="zone-sub">WALL PAINTING AD</text>
          </g>

          {/* 5. LED & Digital Screen (x: 948..1160) */}
          <g className={`ooh-zone ${activeFormat.zone === 'led' ? 'is-lit' : ''}`}>
            <rect x="948" y="24" width="206" height="88" rx="8" className="zone-screen ooh-led-pulse" />
            <rect x="1044" y="112" width="14" height="94" fill="#475569" />
            <text x="1051" y="62" textAnchor="middle" className="zone-title">YOUR BRAND HERE</text>
            <text x="1051" y="83" textAnchor="middle" className="zone-sub">LED DIGITAL SCREEN</text>
          </g>

          {/* Sidewalk + Yellow/Black Curb */}
          <rect x="0" y="204" width="1200" height="10" fill="#475569" />
          <line x1="0" y1="214" x2="1200" y2="214" stroke="#ffd000" strokeWidth="4" strokeDasharray="18 18" />

          {/* 4-LANE ASPHALT ROAD (y: 216 to 420 -> 204px total, ~51px per route) */}
          <rect x="0" y="216" width="1200" height="204" fill="url(#ooh-asphalt)" />

          {/* Divider between Route 1 & Route 2 */}
          <line x1="0" y1="266" x2="1200" y2="266" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="24 22" className="ooh-road-dashes" />

          {/* Center 4-Lane Highway Median */}
          <rect x="0" y="314" width="1200" height="9" fill="#334155" />
          <line x1="0" y1="318.5" x2="1200" y2="318.5" stroke="#ffd000" strokeWidth="3" strokeDasharray="30 16" />

          {/* Divider between Route 3 & Route 4 */}
          <line x1="0" y1="369" x2="1200" y2="369" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="24 22" className="ooh-road-dashes-rev" />

          {/* ================= ROUTE 1 (y: 216..266, Left -> Right): REAL RED CITY BUS ================= */}
          <g className={`ooh-vehicle-bus ${activeFormat.zone === 'bus' ? 'is-lit' : ''}`}>
            <polygon points="142,238 190,230 190,256 142,248" fill="url(#beam-right)" />
            <rect x="0" y="216" width="144" height="42" rx="7" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
            <rect x="8" y="221" width="120" height="13" rx="3" fill="#0f172a" />
            <rect x="10" y="237" width="104" height="15" rx="3" className="zone-screen-bus" />
            <text x="62" y="248" textAnchor="middle" className="veh-label-dark">YOUR BRAND HERE</text>
            <rect x="138" y="238" width="6" height="9" rx="2" fill="#fde047" />
            <rect x="0" y="239" width="4" height="8" fill="#ef4444" />
            <circle cx="28" cy="258" r="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            <circle cx="114" cy="258" r="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
          </g>

          {/* ================= ROUTE 2 (y: 266..314, Left -> Right): WHITE & ORANGE TEMPO VAN ================= */}
          <g className={`ooh-vehicle-tempo ${activeFormat.zone === 'tempo' ? 'is-lit' : ''}`}>
            <polygon points="122,290 164,283 164,305 122,298" fill="url(#beam-right)" />
            <rect x="0" y="268" width="86" height="36" rx="4" fill="#ff6a00" stroke="#fed7aa" strokeWidth="1.5" />
            <rect x="6" y="273" width="74" height="26" rx="3" className="zone-screen-tempo" />
            <text x="43" y="285" textAnchor="middle" className="veh-label-dark">YOUR BRAND</text>
            <text x="43" y="294" textAnchor="middle" className="veh-label-dark">HERE</text>
            <path d="M86 274h24l12 14v16H86V274Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
            <polygon points="92,278 106,278 113,287 92,287" fill="#1e293b" />
            <rect x="118" y="291" width="5" height="7" rx="1" fill="#fde047" />
            <circle cx="24" cy="306" r="7.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.8" />
            <circle cx="103" cy="306" r="7.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.8" />
          </g>

          {/* ================= ROUTE 3 (y: 323..369, Right -> Left): SILVER CAB & SKY-BLUE E-RICKSHAW ================= */}
          <g className={`ooh-vehicle-car ${activeFormat.zone === 'car' ? 'is-lit' : ''}`}>
            <polygon points="0,348 -44,341 -44,361 0,354" fill="url(#beam-left)" />
            <path d="M4 345 L18 330 Q24 326 38 326 L74 326 Q86 326 94 335 L108 344 L108 359 L4 359 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M22 330 L68 330 L76 341 L16 341 Z" fill="#1e293b" />
            <rect x="28" y="342" width="52" height="14" rx="2.5" className="zone-screen-cab" />
            <text x="54" y="352" textAnchor="middle" className="veh-label-light">YOUR BRAND</text>
            <rect x="2" y="345" width="5" height="6" rx="1" fill="#fde047" />
            <circle cx="24" cy="360" r="7.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.6" />
            <circle cx="86" cy="360" r="7.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.6" />
          </g>

          <g className={`ooh-vehicle-erickshaw ${activeFormat.zone === 'erickshaw' ? 'is-lit' : ''}`}>
            <polygon points="4,347 -34,340 -34,359 4,353" fill="url(#beam-left)" />
            <rect x="6" y="325" width="84" height="34" rx="5" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="12" y="330" width="72" height="22" rx="3" className="zone-screen-eric" />
            <text x="48" y="344" textAnchor="middle" className="veh-label-dark">YOUR BRAND</text>
            <circle cx="22" cy="360" r="7" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="74" cy="360" r="7" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
          </g>

          {/* ================= ROUTE 4 (y: 369..420, Right -> Left): GREEN & YELLOW AUTO-RICKSHAW ================= */}
          <g className={`ooh-vehicle-auto ${activeFormat.zone === 'auto' ? 'is-lit' : ''}`}>
            <polygon points="8,397 -34,390 -34,410 8,403" fill="url(#beam-left)" />
            <path d="M10 407 L16 386 L84 386 L90 407 Z" fill="#15803d" stroke="#86efac" strokeWidth="1.5" />
            <path d="M16 386 L22 372 Q26 369 36 369 L68 369 Q78 369 82 380 L85 386 Z" className="zone-screen-auto" stroke="#fef08a" strokeWidth="1.5" />
            <text x="50" y="381" textAnchor="middle" className="veh-label-dark">YOUR BRAND</text>
            <rect x="26" y="390" width="46" height="14" rx="2" fill="#ffffff" />
            <text x="49" y="400" textAnchor="middle" className="veh-label-dark">HERE</text>
            <rect x="8" y="393" width="5" height="6" rx="1" fill="#fde047" />
            <circle cx="26" cy="409" r="7.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="74" cy="409" r="7.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
          </g>
        </svg>

        {/* Mobile-Optimized Big Vehicles & Road Stage (All 5 Ads & All 5 Vehicles Visible) */}
        <svg viewBox="0 0 500 420" className="ooh-skyline-svg ooh-stage-mobile" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="ooh-sky-mob" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#081533" />
              <stop offset="65%" stopColor="#122b63" />
              <stop offset="100%" stopColor="#1c3b7a" />
            </linearGradient>
            <linearGradient id="ooh-asphalt-mob" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262c36" />
              <stop offset="50%" stopColor="#1c2129" />
              <stop offset="100%" stopColor="#161a22" />
            </linearGradient>
            <linearGradient id="beam-right-mob" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255, 224, 102, 0.65)" />
              <stop offset="100%" stopColor="rgba(255, 224, 102, 0)" />
            </linearGradient>
            <linearGradient id="beam-left-mob" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 224, 102, 0.65)" />
              <stop offset="100%" stopColor="rgba(255, 224, 102, 0)" />
            </linearGradient>
          </defs>

          {/* City Sky */}
          <rect width="500" height="158" fill="url(#ooh-sky-mob)" />

          {/* Background Skyline Silhouettes */}
          <g fill="#0e2048">
            <rect x="6" y="55" width="44" height="103" rx="3" />
            <rect x="156" y="45" width="48" height="113" rx="3" />
            <rect x="238" y="38" width="52" height="120" rx="3" />
            <rect x="336" y="48" width="46" height="110" rx="3" />
            <rect x="450" y="52" width="44" height="106" rx="3" />
          </g>

          {/* Green Trees */}
          <g>
            <circle cx="162" cy="148" r="11" fill="#15803d" />
            <rect x="160" y="152" width="4" height="10" fill="#78350f" />
            <circle cx="344" cy="148" r="11" fill="#16a34a" />
            <rect x="342" y="152" width="4" height="10" fill="#78350f" />
          </g>

          {/* ================= TOP TIER OOH ADVERTISEMENTS ================= */}
          {/* 1. Hoarding / Billboard (Top Left) */}
          <g className={`ooh-zone ${activeFormat.zone === 'billboard' ? 'is-lit' : ''}`}>
            <rect x="12" y="10" width="228" height="58" rx="6" className="zone-screen" />
            <rect x="68" y="68" width="8" height="26" fill="#475569" />
            <rect x="172" y="68" width="8" height="26" fill="#475569" />
            <text x="126" y="34" textAnchor="middle" className="zone-title" style={{ fontSize: '11px', fontWeight: 800 }}>YOUR BRAND HERE</text>
            <text x="126" y="50" textAnchor="middle" className="zone-sub" style={{ fontSize: '8px', fontWeight: 700 }}>HOARDING BILLBOARD</text>
          </g>

          {/* 2. Dynamic LED Digital Screen (Top Right) */}
          <g className={`ooh-zone ${activeFormat.zone === 'led' ? 'is-lit' : ''}`}>
            <rect x="260" y="10" width="228" height="58" rx="6" className="zone-screen ooh-led-pulse" />
            <rect x="370" y="68" width="10" height="26" fill="#475569" />
            <text x="374" y="34" textAnchor="middle" className="zone-title" style={{ fontSize: '11px', fontWeight: 800 }}>YOUR BRAND HERE</text>
            <text x="374" y="50" textAnchor="middle" className="zone-sub" style={{ fontSize: '8px', fontWeight: 700 }}>LED DIGITAL SCREEN</text>
          </g>

          {/* ================= STREET LEVEL OOH ADVERTISEMENTS ================= */}
          {/* 3. Metro & Bus Shelter (Street Level Left) */}
          <g className={`ooh-zone ${activeFormat.zone === 'shelter' ? 'is-lit' : ''}`}>
            <path d="M12 94h140l10 10H4l8-10Z" fill="#334155" />
            <rect x="16" y="104" width="132" height="52" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <rect x="88" y="108" width="54" height="44" rx="3" className="zone-screen" />
            <text x="115" y="124" textAnchor="middle" className="zone-title" style={{ fontSize: '7.5px', fontWeight: 800 }}>YOUR</text>
            <text x="115" y="134" textAnchor="middle" className="zone-title" style={{ fontSize: '7.5px', fontWeight: 800 }}>BRAND</text>
            <text x="115" y="144" textAnchor="middle" className="zone-sub" style={{ fontSize: '6.5px', fontWeight: 700 }}>SHELTER</text>
          </g>

          {/* 4. Mall & Airport Complex (Street Level Center) */}
          <g className={`ooh-zone ${activeFormat.zone === 'mall' ? 'is-lit' : ''}`}>
            <rect x="170" y="86" width="165" height="70" rx="5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="180" y="94" width="145" height="34" rx="4" className="zone-screen" />
            <text x="252" y="110" textAnchor="middle" className="zone-title" style={{ fontSize: '9px', fontWeight: 800 }}>YOUR BRAND HERE</text>
            <text x="252" y="122" textAnchor="middle" className="zone-sub" style={{ fontSize: '7px', fontWeight: 700 }}>MALL &amp; AIRPORT</text>
            <rect x="186" y="132" width="36" height="24" rx="2" fill="#0f172a" />
            <rect x="234" y="132" width="36" height="24" rx="2" fill="#0f172a" />
            <rect x="282" y="132" width="36" height="24" rx="2" fill="#0f172a" />
          </g>

          {/* 5. Pan-India Wall Painting (Street Level Right) */}
          <g className={`ooh-zone ${activeFormat.zone === 'wall' ? 'is-lit' : ''}`}>
            <rect x="350" y="90" width="140" height="66" rx="3" fill="#9a3412" stroke="#fdba74" strokeWidth="1.5" />
            <rect x="358" y="96" width="124" height="54" rx="3" className="zone-screen" />
            <text x="420" y="116" textAnchor="middle" className="zone-title" style={{ fontSize: '8.5px', fontWeight: 800 }}>YOUR BRAND</text>
            <text x="420" y="128" textAnchor="middle" className="zone-title" style={{ fontSize: '8.5px', fontWeight: 800 }}>HERE</text>
            <text x="420" y="140" textAnchor="middle" className="zone-sub" style={{ fontSize: '6.5px', fontWeight: 700 }}>WALL PAINTING</text>
          </g>

          {/* Sidewalk & Yellow/Black Curb */}
          <rect x="0" y="156" width="500" height="10" fill="#475569" />
          <line x1="0" y1="166" x2="500" y2="166" stroke="#ffd000" strokeWidth="4" strokeDasharray="16 16" />

          {/* 4-LANE ASPHALT HIGHWAY (y: 168 to 420 -> 252px total, ~63px per route) */}
          <rect x="0" y="168" width="500" height="252" fill="url(#ooh-asphalt-mob)" />

          {/* Divider Route 1 & 2 */}
          <line x1="0" y1="228" x2="500" y2="228" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="20 18" className="ooh-road-dashes" />

          {/* Center Median Divider */}
          <rect x="0" y="288" width="500" height="8" fill="#334155" />
          <line x1="0" y1="292" x2="500" y2="292" stroke="#ffd000" strokeWidth="3" strokeDasharray="24 16" />

          {/* Divider Route 3 & 4 */}
          <line x1="0" y1="352" x2="500" y2="352" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="20 18" className="ooh-road-dashes-rev" />

          {/* ================= ROUTE 1 (y: 168..228, Left -> Right): MEGA RED BUS ================= */}
          <g className={`ooh-mob-bus ${activeFormat.zone === 'bus' ? 'is-lit' : ''}`}>
            <polygon points="160,195 210,185 210,218 160,208" fill="url(#beam-right-mob)" />
            <rect x="0" y="172" width="164" height="48" rx="8" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.8" />
            <rect x="10" y="177" width="140" height="14" rx="3" fill="#0f172a" />
            <rect x="12" y="194" width="124" height="18" rx="3" className="zone-screen-bus" />
            <text x="74" y="206" textAnchor="middle" className="veh-mob-label-dark">YOUR BRAND HERE</text>
            <rect x="156" y="196" width="6" height="10" rx="1.5" fill="#fde047" />
            <rect x="0" y="197" width="4" height="8" fill="#ef4444" />
            <circle cx="32" cy="220" r="9.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.2" />
            <circle cx="132" cy="220" r="9.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3.2" />
          </g>

          {/* ================= ROUTE 2 (y: 228..288, Left -> Right): TEMPO VAN ================= */}
          <g className={`ooh-mob-tempo ${activeFormat.zone === 'tempo' ? 'is-lit' : ''}`}>
            <polygon points="138,252 188,244 188,272 138,264" fill="url(#beam-right-mob)" />
            <rect x="0" y="232" width="98" height="44" rx="5" fill="#ff6a00" stroke="#fed7aa" strokeWidth="1.8" />
            <rect x="6" y="238" width="86" height="32" rx="3" className="zone-screen-tempo" />
            <text x="49" y="251" textAnchor="middle" className="veh-mob-label-dark">YOUR BRAND</text>
            <text x="49" y="263" textAnchor="middle" className="veh-mob-label-dark">HERE</text>
            <path d="M98 238h26l14 16v22H98V238Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
            <polygon points="104,244 120,244 130,256 104,256" fill="#1e293b" />
            <rect x="134" y="258" width="5" height="8" rx="1.5" fill="#fde047" />
            <circle cx="28" cy="276" r="9" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            <circle cx="120" cy="276" r="9" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
          </g>

          {/* ================= ROUTE 3 (y: 296..352, Right -> Left): CAB & E-RICKSHAW ================= */}
          <g className={`ooh-mob-car ${activeFormat.zone === 'car' ? 'is-lit' : ''}`}>
            <polygon points="0,324 -46,316 -46,340 0,332" fill="url(#beam-left-mob)" />
            <path d="M5 320 L20 302 Q28 296 44 296 L88 296 Q102 296 110 306 L126 318 L126 338 L5 338 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.8" />
            <path d="M24 302 L82 302 L92 316 L18 316 Z" fill="#1e293b" />
            <rect x="32" y="318" width="64" height="16" rx="3" className="zone-screen-cab" />
            <text x="64" y="329" textAnchor="middle" className="veh-mob-label-light">YOUR BRAND</text>
            <rect x="2" y="322" width="4" height="7" rx="1" fill="#fde047" />
            <circle cx="28" cy="339" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            <circle cx="104" cy="339" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
          </g>

          <g className={`ooh-mob-erickshaw ${activeFormat.zone === 'erickshaw' ? 'is-lit' : ''}`}>
            <polygon points="4,324 -42,316 -42,338 4,330" fill="url(#beam-left-mob)" />
            <rect x="6" y="298" width="96" height="40" rx="5" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.8" />
            <rect x="14" y="304" width="80" height="26" rx="3" className="zone-screen-eric" />
            <text x="54" y="320" textAnchor="middle" className="veh-mob-label-dark">YOUR BRAND HERE</text>
            <circle cx="24" cy="338" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.8" />
            <circle cx="84" cy="338" r="8.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.8" />
          </g>

          {/* ================= ROUTE 4 (y: 352..420, Right -> Left): AUTO RICKSHAW ================= */}
          <g className={`ooh-mob-auto ${activeFormat.zone === 'auto' ? 'is-lit' : ''}`}>
            <polygon points="0,388 -50,380 -50,404 0,396" fill="url(#beam-left-mob)" />
            <path d="M12 402 L18 376 L98 376 L104 402 Z" fill="#15803d" stroke="#86efac" strokeWidth="1.8" />
            <path d="M18 376 L25 358 Q30 354 42 354 L78 354 Q90 354 95 366 L98 376 Z" className="zone-screen-auto" stroke="#fef08a" strokeWidth="1.8" />
            <text x="60" y="368" textAnchor="middle" className="veh-mob-label-dark">YOUR BRAND</text>
            <rect x="30" y="379" width="54" height="15" rx="2.5" fill="#ffffff" />
            <text x="57" y="390" textAnchor="middle" className="veh-mob-label-dark">HERE</text>
            <rect x="8" y="385" width="5" height="7" rx="1.5" fill="#fde047" />
            <circle cx="30" cy="404" r="9" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
            <circle cx="86" cy="404" r="9" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
          </g>
        </svg>
      </div>

      {/* 10 Interactive Transit & OOH Format Cards (Clean 5x2 Grid on Wide Desktop) */}
      <div className="ooh-grid ooh-grid-ten">
        {OOH_FORMATS_CREATIVE.map((fmt, index) => {
          const isActive = fmt.id === activeId;
          return (
            <button
              key={fmt.id}
              type="button"
              className={`ooh-card reveal-item${isActive ? ' is-active' : ''}`}
              data-stagger={index % 5}
              style={{ '--ooh-idx': index, '--stagger': index % 5 }}
              aria-pressed={isActive}
              onMouseEnter={() => setActiveId(fmt.id)}
              onFocus={() => setActiveId(fmt.id)}
              onClick={() => setActiveId(fmt.id)}
            >
              <div className="ooh-card-top">
                <span className="ooh-icon-badge">
                  <OohIcon id={fmt.id} />
                </span>
                <span className="ooh-tag">{fmt.tag}</span>
              </div>
              <h4>{fmt.title}</h4>
              <p>{fmt.detail}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
