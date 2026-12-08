import { useId, useState } from 'react';

const AUTO_ZONES = [
  {
    id: 'left',
    label: 'Left Side Sticker',
    viewLabel: 'LEFT SIDE HOOD VIEW',
    badge: 'PASSENGER ENTRY REACH',
    material: 'Waterproof Star Flex / UV Laminated Vinyl',
    reach: '3,200+ Pedestrian Views / Auto',
    detail:
      'Branded ad sticker mounted directly on the yellow canopy hood flap along the left passenger-entry side—seen clearly by commuters boarding and walking along kerbsides and footpaths.',
  },
  {
    id: 'back',
    label: 'Back Panel Sticker',
    viewLabel: 'REAR VIEW ANGLE',
    badge: 'RED-LIGHT DWELL TIME',
    material: 'UV Laminated Weatherproof Vinyl Sticker',
    reach: '3,800+ Signal Views / Auto',
    detail:
      'Positioned directly at eye level on the yellow rear hood for cars, bikes, and commuters stopped behind the auto at traffic junctions—ideal for phone numbers & QR codes.',
  },
  {
    id: 'right',
    label: 'Right Side Sticker',
    viewLabel: 'RIGHT SIDE HOOD VIEW',
    badge: 'ROAD TRAFFIC DOMINANCE',
    material: 'Waterproof Star Flex / UV Laminated Vinyl',
    reach: '3,600+ Overtaking Views / Auto',
    detail:
      'Prominent ad sticker mounted on the yellow canopy hood flap along the driver/traffic-facing right side—dominating view of overtaking cars, bikes, and buses on busy roads.',
  },
];

const REAL_PROOF_PHOTOS = [
  { src: '/projects/page11-img2.jpg', label: 'JSW & Prince Hood' },
  { src: '/projects/page14-img1.jpg', label: 'KEI Pan-India' },
  { src: '/projects/page18-img3.jpg', label: 'Bharat Taxi' },
  { src: '/projects/page19-img1.jpg', label: 'Vinyl Sticker' },
];

function formatBrandLines(brand) {
  const text = (brand || '').trim().toUpperCase();
  if (!text) return { lines: ['YOUR BRAND'], fontSize: 11 };

  // Short single-line brand (1 to 10 chars)
  if (text.length <= 10) {
    return { lines: [text], fontSize: 11 };
  }

  // Medium single-word brand (11 to 13 chars)
  if (text.length <= 13 && !text.includes(' ')) {
    return { lines: [text], fontSize: 9.2 };
  }

  // If text has spaces, split into 2 balanced lines:
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 1) {
    let line1 = [];
    let line2 = [];
    let acc = 0;
    const targetMid = Math.ceil(text.length / 2);

    for (let i = 0; i < words.length; i++) {
      if (acc + words[i].length <= targetMid || line1.length === 0) {
        line1.push(words[i]);
        acc += words[i].length + 1;
      } else {
        line2.push(words[i]);
      }
    }

    if (line2.length === 0 && line1.length > 1) {
      line2.push(line1.pop());
    }

    const str1 = line1.join(' ');
    const str2 = line2.join(' ');
    const maxLen = Math.max(str1.length, str2.length);
    const size = maxLen > 18 ? 6.5 : maxLen > 14 ? 7.4 : maxLen > 10 ? 8.4 : 9.5;
    return { lines: [str1, str2].filter(Boolean), fontSize: size };
  }

  // Very long single word without spaces (e.g. 14 to 32 chars)
  const mid = Math.ceil(text.length / 2);
  const str1 = text.slice(0, mid);
  const str2 = text.slice(mid);
  const maxLen = Math.max(str1.length, str2.length);
  const size = maxLen > 14 ? 6.8 : 8;
  return { lines: [str1, str2], fontSize: size };
}

function BrandNameText({ cx, centerY, brand }) {
  const { lines, fontSize } = formatBrandLines(brand);

  if (lines.length === 1) {
    return (
      <text
        x={cx}
        y={centerY}
        textAnchor="middle"
        fill="#ffd000"
        fontSize={fontSize}
        fontWeight="800"
        letterSpacing="0.03em"
      >
        {lines[0]}
      </text>
    );
  }

  const lineGap = fontSize * 1.32;
  const startY = centerY - lineGap / 2 + 1;

  return (
    <g>
      <text
        x={cx}
        y={startY}
        textAnchor="middle"
        fill="#ffd000"
        fontSize={fontSize}
        fontWeight="800"
        letterSpacing="0.02em"
      >
        {lines[0]}
      </text>
      <text
        x={cx}
        y={startY + lineGap}
        textAnchor="middle"
        fill="#ffd000"
        fontSize={fontSize}
        fontWeight="800"
        letterSpacing="0.02em"
      >
        {lines[1]}
      </text>
    </g>
  );
}

function AutoAngleArtwork({ zoneId, displayBrand }) {
  // Rear View (Back Panel Sticker on Yellow Hood)
  if (zoneId === 'back') {
    return (
      <g className="fs-view-group fs-auto-float" key="back">
        <ellipse cx="270" cy="282" rx="120" ry="12" fill="rgba(0,0,0,0.5)" />
        {/* Rear Tires */}
        <rect x="164" y="232" width="28" height="48" rx="7" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
        <rect x="348" y="232" width="28" height="48" rx="7" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.5" />
        {/* Rear Mudflaps */}
        <rect x="156" y="258" width="12" height="20" rx="2" fill="#1e293b" />
        <rect x="372" y="258" width="12" height="20" rx="2" fill="#1e293b" />

        {/* Real Yellow Rexine Canopy (Top & Rear Hood) */}
        <path
          d="M168 168 L174 72 Q178 46 218 46 L322 46 Q362 46 366 72 L372 168 Z"
          fill="#f59e0b"
          stroke="#fef08a"
          strokeWidth="2.5"
        />
        {/* Canopy Seam Lines */}
        <line x1="216" y1="48" x2="216" y2="168" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
        <line x1="324" y1="48" x2="324" y2="168" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />

        {/* Lower Green Metallic Rear Body & Engine Compartment Door */}
        <path
          d="M162 168 L378 168 L382 246 Q382 258 368 258 L172 258 Q158 258 158 246 Z"
          fill="#15803d"
          stroke="#86efac"
          strokeWidth="2.5"
        />
        {/* Yellow Regulatory Belt */}
        <rect x="160" y="168" width="220" height="6" fill="#ffd000" />
        {/* Engine Door with Cooling Louvers */}
        <rect x="218" y="184" width="104" height="56" rx="6" fill="#14532d" stroke="#4ade80" strokeWidth="1.5" />
        <line x1="232" y1="196" x2="308" y2="196" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="232" y1="206" x2="308" y2="206" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="232" y1="216" x2="308" y2="216" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="232" y1="226" x2="308" y2="226" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />

        {/* Taillights & Indicators */}
        <rect x="168" y="180" width="26" height="14" rx="3" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
        <rect x="346" y="180" width="26" height="14" rx="3" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
        <rect x="168" y="198" width="20" height="9" rx="2" fill="#f59e0b" />
        <rect x="352" y="198" width="20" height="9" rx="2" fill="#f59e0b" />

        {/* Yellow Registration Number Plate */}
        <rect x="316" y="232" width="54" height="18" rx="3" fill="#ffd000" stroke="#0f172a" strokeWidth="1.5" />
        <text x="343" y="244" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="800">
          MH 01 VV
        </text>
        {/* Rear Chrome Bumper Bar */}
        <rect x="154" y="250" width="232" height="10" rx="5" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />

        {/* ★★★ BACK PANEL STICKER (ON THE YELLOW HOOD) ★★★ */}
        <rect x="188" y="66" width="164" height="88" rx="8" fill="#1e3a78" stroke="#ffd000" strokeWidth="3" />
        <rect x="194" y="72" width="152" height="18" rx="4" fill="#ffd000" />
        <text x="270" y="85" textAnchor="middle" fill="#081533" fontSize="8.5" fontWeight="800" letterSpacing="0.04em">
          BACK PANEL STICKER
        </text>
        <BrandNameText cx={270} centerY={110} brand={displayBrand} />
        <text x="270" y="128" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">
          RED-LIGHT SIGNAL DWELL TIME
        </text>
        <text x="270" y="142" textAnchor="middle" fill="#93c5fd" fontSize="6.8" fontWeight="700">
          CALL / SCAN QR • PAN-INDIA FLEET
        </text>
      </g>
    );
  }

  // Right Side View (Facing Left, Right Side Sticker ON THE YELLOW CANOPY)
  if (zoneId === 'right') {
    return (
      <g className="fs-view-group fs-auto-float" key="right">
        {/* Ground Shadow */}
        <ellipse cx="260" cy="282" rx="175" ry="12" fill="rgba(0,0,0,0.5)" />

        {/* 1. Wheels & Mudflaps (Facing Left) */}
        {/* Front Wheel on Left (cx: 122, cy: 256) */}
        <circle cx="122" cy="256" r="23" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
        <circle cx="122" cy="256" r="9" fill="#ffd000" stroke="#0f172a" strokeWidth="2" />
        <circle cx="122" cy="256" r="3.5" fill="#0f172a" />
        {/* Front Fork & Trailing Link */}
        <line x1="122" y1="256" x2="132" y2="228" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="122" cy="256" r="5" fill="#475569" />
        {/* Front Curved Mudguard */}
        <path
          d="M146 254 Q142 224 106 228 L100 242 Q122 238 128 254 Z"
          fill="#15803d"
          stroke="#86efac"
          strokeWidth="2"
        />

        {/* Rear Wheel on Right (cx: 368, cy: 256) */}
        <circle cx="368" cy="256" r="23" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
        <circle cx="368" cy="256" r="9" fill="#ffd000" stroke="#0f172a" strokeWidth="2" />
        <circle cx="368" cy="256" r="3.5" fill="#0f172a" />
        {/* Rear Mudflap behind tire */}
        <rect x="392" y="244" width="10" height="24" rx="2" fill="#1e293b" />
        <line x1="394" y1="262" x2="400" y2="262" stroke="#94a3b8" strokeWidth="1.5" />

        {/* 2. Cabin Interior (Facing Left) */}
        <path d="M392 168 L172 168 L176 246 L338 246 Z" fill="#091322" />
        {/* Passenger Bench Seat Cushion */}
        <rect x="304" y="210" width="76" height="34" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        <rect x="362" y="168" width="22" height="46" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        {/* Driver Seat & Backrest */}
        <rect x="180" y="200" width="46" height="42" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        <rect x="214" y="152" width="16" height="50" rx="3" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        {/* Handlebar & Digital Fare Meter */}
        <line x1="178" y1="230" x2="164" y2="162" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="158" y="156" width="16" height="11" rx="2" fill="#0f172a" stroke="#ffd000" strokeWidth="1" />
        <rect x="161" y="159" width="10" height="5" fill="#dc2626" />

        {/* 3. Lower Green Metallic Chassis Body (Facing Left) */}
        <path
          d="M396 168 L398 244 Q398 254 386 254 L380 254 Q368 232 348 232 Q330 232 324 254 L172 254 L160 252 L110 226 Q102 214 114 198 L128 168 L172 168 Z"
          fill="#15803d"
          stroke="#86efac"
          strokeWidth="2.5"
        />
        {/* Closed Driver Right-Side Safety Door Panel */}
        <rect x="178" y="176" width="74" height="68" rx="4" fill="#14532d" stroke="#86efac" strokeWidth="1.5" />
        <line x1="184" y1="186" x2="246" y2="186" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="184" y1="200" x2="246" y2="200" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="184" y1="214" x2="246" y2="214" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
        {/* Footstep Ribbed Mat */}
        <rect x="178" y="246" width="124" height="7" rx="2" fill="#0f172a" />
        <line x1="184" y1="249" x2="296" y2="249" stroke="#ffd000" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Front Nose Cowl */}
        <path d="M166 168 L128 168 L114 198 L136 220 Z" fill="#166534" stroke="#86efac" strokeWidth="1.5" />
        {/* Round Chrome Headlight */}
        <circle cx="114" cy="204" r="9.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.8" />
        <circle cx="114" cy="204" r="7" fill="#fef08a" />
        {/* Amber Front Turn Indicator */}
        <rect x="125" y="214" width="7" height="9" rx="2" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
        {/* Rear Red Taillight */}
        <rect x="394" y="178" width="6" height="20" rx="2" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
        {/* Rear Engine Louvers */}
        <rect x="362" y="194" width="28" height="16" rx="3" fill="#0f172a" stroke="#166534" strokeWidth="1.2" />
        <line x1="366" y1="198" x2="386" y2="198" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="366" y1="202" x2="386" y2="202" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="366" y1="206" x2="386" y2="206" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
        {/* Yellow Regulatory Belt */}
        <line x1="130" y1="174" x2="394" y2="174" stroke="#ffd000" strokeWidth="3" />

        {/* 4. Windshield & Front Pillar (Facing Left) */}
        <path
          d="M172 76 L136 78 L126 168 L172 168 Z"
          fill="rgba(147, 197, 253, 0.28)"
          stroke="#93c5fd"
          strokeWidth="2.5"
        />
        <path d="M136 78 L126 168" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        {/* Wiper */}
        <line x1="142" y1="166" x2="156" y2="108" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        {/* Rearview Mirror */}
        <line x1="142" y1="146" x2="124" y2="140" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="122" cy="140" rx="3.5" ry="5.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.5" />

        {/* 5. Real Yellow Rexine Canopy (Facing Left) */}
        <path
          d="M398 168 L396 86 Q394 58 362 58 L176 58 Q150 58 138 76 L172 76 L174 100 L248 100 L248 168 Z"
          fill="#f59e0b"
          stroke="#fde047"
          strokeWidth="2.5"
        />
        {/* Roof Curvature & Seams */}
        <path d="M366 58 L172 58 Q150 58 140 76 L394 76 Q384 58 366 58 Z" fill="#ffd000" />
        <line x1="320" y1="58" x2="320" y2="76" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
        <line x1="250" y1="58" x2="250" y2="76" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
        {/* Front Canopy Brow */}
        <path d="M176 58 L136 76 L140 86 L178 76 Z" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.5" />

        {/* 6. ★★★ RIGHT SIDE STICKER: POSITIONED DIRECTLY ON THE YELLOW CANOPY FLAP ★★★ */}
        <g className="fs-sticker-badge">
          <rect
            x="254"
            y="82"
            width="134"
            height="80"
            rx="7"
            fill="#1e3a78"
            stroke="#ffd000"
            strokeWidth="3"
            filter="drop-shadow(0 4px 10px rgba(0,0,0,0.35))"
          />
          <rect x="258" y="86" width="126" height="15" rx="3" fill="#ffd000" />
          <text x="321" y="97" textAnchor="middle" fill="#081533" fontSize="8" fontWeight="800" letterSpacing="0.04em">
            RIGHT SIDE STICKER
          </text>
          <BrandNameText cx={321} centerY={121} brand={displayBrand} />
          <text x="321" y="139" textAnchor="middle" fill="#ffffff" fontSize="7.2" fontWeight="700">
            OVERTAKING &amp; TRAFFIC
          </text>
          <text x="321" y="151" textAnchor="middle" fill="#93c5fd" fontSize="6.2" fontWeight="700">
            HIGH-RECALL VINYL AD
          </text>

          <circle cx="258" cy="86" r="1.8" fill="#ffd000" />
          <circle cx="384" cy="86" r="1.8" fill="#ffd000" />
          <circle cx="258" cy="158" r="1.8" fill="#ffd000" />
          <circle cx="384" cy="158" r="1.8" fill="#ffd000" />
        </g>
      </g>
    );
  }

  // Default: 'left' — Left Side View (Facing Right, Left Side Sticker ON THE YELLOW CANOPY)
  return (
    <g className="fs-view-group fs-auto-float" key="left">
      {/* Ground Shadow */}
      <ellipse cx="280" cy="282" rx="175" ry="12" fill="rgba(0,0,0,0.5)" />

      {/* 1. Wheels & Mudflaps (Facing Right) */}
      {/* Rear Wheel (cx: 172, cy: 256) */}
      <circle cx="172" cy="256" r="23" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
      <circle cx="172" cy="256" r="9" fill="#ffd000" stroke="#0f172a" strokeWidth="2" />
      <circle cx="172" cy="256" r="3.5" fill="#0f172a" />
      {/* Rear Rubber Mudflap */}
      <rect x="138" y="244" width="10" height="24" rx="2" fill="#1e293b" />
      <line x1="140" y1="262" x2="146" y2="262" stroke="#94a3b8" strokeWidth="1.5" />

      {/* Front Wheel on Right (cx: 418, cy: 256) */}
      <circle cx="418" cy="256" r="23" fill="#0f172a" stroke="#cbd5e1" strokeWidth="4.5" />
      <circle cx="418" cy="256" r="9" fill="#ffd000" stroke="#0f172a" strokeWidth="2" />
      <circle cx="418" cy="256" r="3.5" fill="#0f172a" />
      {/* Front Single-Sided Fork & Link Rod */}
      <line x1="418" y1="256" x2="408" y2="228" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="418" cy="256" r="5" fill="#475569" />
      {/* Front Curved Mudguard */}
      <path
        d="M394 254 Q398 224 434 228 L440 242 Q418 238 412 254 Z"
        fill="#15803d"
        stroke="#86efac"
        strokeWidth="2"
      />

      {/* 2. Cabin Interior (Facing Right) */}
      <path d="M148 168 L368 168 L364 246 L202 246 Z" fill="#091322" />
      {/* Passenger Bench Seat */}
      <rect x="160" y="210" width="76" height="34" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
      <rect x="156" y="168" width="22" height="46" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
      {/* Driver Seat & Backrest */}
      <rect x="314" y="200" width="46" height="42" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
      <rect x="310" y="152" width="16" height="50" rx="3" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
      {/* Handlebar & Digital Fare Meter */}
      <line x1="362" y1="230" x2="376" y2="162" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="366" y="156" width="16" height="11" rx="2" fill="#0f172a" stroke="#ffd000" strokeWidth="1" />
      <rect x="369" y="159" width="10" height="5" fill="#dc2626" />
      {/* Passenger Entry Grab Pipe */}
      <line x1="242" y1="170" x2="242" y2="246" stroke="#ffd000" strokeWidth="3" strokeLinecap="round" />

      {/* 3. Lower Green Metallic Chassis Body (Facing Right) */}
      <path
        d="M144 168 L142 244 Q142 254 154 254 L160 254 Q172 232 192 232 Q210 232 216 254 L368 254 L380 252 L430 226 Q438 214 426 198 L412 168 L368 168 Z"
        fill="#15803d"
        stroke="#86efac"
        strokeWidth="2.5"
      />
      {/* Passenger Footstep Ribbed Mat */}
      <rect x="238" y="246" width="124" height="7" rx="2" fill="#0f172a" />
      <line x1="244" y1="249" x2="356" y2="249" stroke="#ffd000" strokeWidth="1.5" strokeDasharray="6 4" />
      {/* Front Nose Cowl */}
      <path d="M374 168 L412 168 L426 198 L404 220 Z" fill="#166534" stroke="#86efac" strokeWidth="1.5" />
      {/* Round Chrome Headlight */}
      <circle cx="426" cy="204" r="9.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.8" />
      <circle cx="426" cy="204" r="7" fill="#fef08a" />
      {/* Amber Front Turn Indicator */}
      <rect x="408" y="214" width="7" height="9" rx="2" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
      {/* Rear Red Taillight */}
      <rect x="140" y="178" width="6" height="20" rx="2" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
      {/* Rear Engine Louvers */}
      <rect x="150" y="194" width="28" height="16" rx="3" fill="#0f172a" stroke="#166534" strokeWidth="1.2" />
      <line x1="154" y1="198" x2="174" y2="198" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="154" y1="202" x2="174" y2="202" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="154" y1="206" x2="174" y2="206" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
      {/* Yellow Regulatory Belt */}
      <line x1="146" y1="174" x2="410" y2="174" stroke="#ffd000" strokeWidth="3" />

      {/* 4. Windshield & Front Pillar (Facing Right) */}
      <path
        d="M368 76 L404 78 L414 168 L368 168 Z"
        fill="rgba(147, 197, 253, 0.28)"
        stroke="#93c5fd"
        strokeWidth="2.5"
      />
      <path d="M404 78 L414 168" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
      {/* Wiper */}
      <line x1="398" y1="166" x2="384" y2="108" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
      {/* Rearview Mirror */}
      <line x1="398" y1="146" x2="416" y2="140" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="418" cy="140" rx="3.5" ry="5.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.5" />

      {/* 5. Real Yellow Rexine Canopy (Facing Right) */}
      <path
        d="M142 168 L144 86 Q146 58 178 58 L364 58 Q390 58 402 76 L368 76 L366 100 L292 100 L292 168 Z"
        fill="#f59e0b"
        stroke="#fde047"
        strokeWidth="2.5"
      />
      {/* Roof Curvature & Seams */}
      <path d="M174 58 L368 58 Q390 58 400 76 L146 76 Q156 58 174 58 Z" fill="#ffd000" />
      <line x1="220" y1="58" x2="220" y2="76" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
      <line x1="290" y1="58" x2="290" y2="76" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
      {/* Front Canopy Brow */}
      <path d="M364 58 L404 76 L400 86 L362 76 Z" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.5" />

      {/* 6. ★★★ LEFT SIDE STICKER: POSITIONED DIRECTLY ON THE YELLOW CANOPY FLAP ★★★ */}
      <g className="fs-sticker-badge">
        <rect
          x="152"
          y="82"
          width="134"
          height="80"
          rx="7"
          fill="#1e3a78"
          stroke="#ffd000"
          strokeWidth="3"
          filter="drop-shadow(0 4px 10px rgba(0,0,0,0.35))"
        />
        <rect x="156" y="86" width="126" height="15" rx="3" fill="#ffd000" />
        <text x="219" y="97" textAnchor="middle" fill="#081533" fontSize="8" fontWeight="800" letterSpacing="0.04em">
          LEFT SIDE STICKER
        </text>
        <BrandNameText cx={219} centerY={121} brand={displayBrand} />
        <text x="219" y="139" textAnchor="middle" fill="#ffffff" fontSize="7.2" fontWeight="700">
          FOOTPATH &amp; COMMUTER
        </text>
        <text x="219" y="151" textAnchor="middle" fill="#93c5fd" fontSize="6.2" fontWeight="700">
          HIGH-RECALL VINYL AD
        </text>

        <circle cx="156" cy="86" r="1.8" fill="#ffd000" />
        <circle cx="282" cy="86" r="1.8" fill="#ffd000" />
        <circle cx="156" cy="158" r="1.8" fill="#ffd000" />
        <circle cx="282" cy="158" r="1.8" fill="#ffd000" />
      </g>
    </g>
  );
}

export default function FlagshipAutoShowcase() {
  const [activeZoneId, setActiveZoneId] = useState('left');
  const [brandPreview, setBrandPreview] = useState('YOUR BRAND');
  const [viewMode, setViewMode] = useState('mockup');
  const [realIndex, setRealIndex] = useState(0);
  const inputId = useId();

  const activeZone = AUTO_ZONES.find((z) => z.id === activeZoneId) || AUTO_ZONES[0];
  const displayBrand = brandPreview.trim() ? brandPreview.trim().toUpperCase().slice(0, 32) : 'YOUR BRAND';

  return (
    <div className="flagship-shell">
      <div className="flagship-top-bar reveal-item">
        <div className="flagship-title-group">
          <p className="eyebrow">Flagship Medium • 360° Interactive Studio</p>
          <h2 id="formats-title">
            Auto Rickshaw <span className="brand-accent">Branding</span>
          </h2>
        </div>

        <div className="flagship-mode-switch" role="group" aria-label="Preview mode">
          <button
            type="button"
            className={`mode-btn${viewMode === 'mockup' ? ' is-active' : ''}`}
            aria-pressed={viewMode === 'mockup'}
            onClick={() => setViewMode('mockup')}
          >
            Live Angle Mockup
          </button>
          <button
            type="button"
            className={`mode-btn${viewMode === 'real' ? ' is-active' : ''}`}
            aria-pressed={viewMode === 'real'}
            onClick={() => setViewMode('real')}
          >
            Real Street Photos
          </button>
        </div>
      </div>

      <div className="flagship-grid">
        <div className="flagship-stage reveal-item reveal-left">
          {viewMode === 'mockup' ? (
            <>
              <div className="brand-preview-bar">
                <label htmlFor={inputId}>Try Your Brand Name Live:</label>
                <input
                  id={inputId}
                  type="text"
                  maxLength={32}
                  value={brandPreview}
                  placeholder="Type your brand name (up to 32 letters)..."
                  onChange={(e) => setBrandPreview(e.target.value)}
                />
                <span className="brand-char-count">{brandPreview.length}/32</span>
              </div>

              <div className="auto-canvas">
                <span className="angle-badge">{activeZone.viewLabel}</span>
                <svg viewBox="0 0 540 330" className="flagship-auto-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="fs-bg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#081533" />
                      <stop offset="100%" stopColor="#142c63" />
                    </linearGradient>
                    <radialGradient id="fs-glow" cx="50%" cy="55%" r="50%">
                      <stop offset="0%" stopColor="rgba(255, 208, 0, 0.25)" />
                      <stop offset="100%" stopColor="rgba(255, 208, 0, 0)" />
                    </radialGradient>
                  </defs>

                  <rect width="540" height="330" rx="18" fill="url(#fs-bg)" />
                  <ellipse cx="270" cy="200" rx="210" ry="110" fill="url(#fs-glow)" />

                  <rect x="0" y="274" width="540" height="56" fill="#181e28" />
                  <line
                    x1="0"
                    y1="302"
                    x2="540"
                    y2="302"
                    stroke="#ffd000"
                    strokeWidth="3"
                    strokeDasharray="24 20"
                    className="fs-road-flow"
                  />

                  <AutoAngleArtwork zoneId={activeZoneId} displayBrand={displayBrand} />
                </svg>
              </div>
            </>
          ) : (
            <div className="real-proof-stage">
              <div className="real-proof-frame">
                <img
                  src={REAL_PROOF_PHOTOS[realIndex].src}
                  alt={REAL_PROOF_PHOTOS[realIndex].label}
                />
                <span className="real-proof-badge">
                  REAL EXECUTION: {REAL_PROOF_PHOTOS[realIndex].label}
                </span>
              </div>
              <div className="real-proof-thumbs">
                {REAL_PROOF_PHOTOS.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    className={`proof-thumb-btn${idx === realIndex ? ' is-active' : ''}`}
                    onClick={() => setRealIndex(idx)}
                  >
                    <img src={item.src} alt={item.label} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flagship-controls reveal-item reveal-right">
          <p className="section-lead">
            Select any placement below to switch the auto-rickshaw view and preview your brand cleanly.
          </p>

          <div className="zone-selector-grid zone-selector-three" role="group" aria-label="Auto branding placement zones">
            {AUTO_ZONES.map((zone, idx) => (
              <button
                key={zone.id}
                type="button"
                className={`zone-pill-btn${activeZoneId === zone.id ? ' is-active' : ''}`}
                aria-pressed={activeZoneId === zone.id}
                onClick={() => {
                  setViewMode('mockup');
                  setActiveZoneId(zone.id);
                }}
              >
                <span className="zone-num">0{idx + 1}</span>
                <span>{zone.label}</span>
              </button>
            ))}
          </div>

          <div className="zone-detail-card" key={activeZone.id}>
            <div className="zone-detail-head">
              <span className="zone-badge">{activeZone.badge}</span>
              <span className="zone-reach">{activeZone.reach}</span>
            </div>
            <h3>{activeZone.label}</h3>
            <p>{activeZone.detail}</p>
            <p className="zone-material">
              <strong>Print Spec:</strong> {activeZone.material}
            </p>
          </div>

          <div className="spotlight-stats">
            <div>
              <strong>50+</strong>
              <span>Cities</span>
            </div>
            <div>
              <strong>10K+</strong>
              <span>Rickshaws</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Visibility</span>
            </div>
          </div>
          <div className="flagship-cta-row">
            <a href="#contact" className="btn btn-primary">
              Launch Auto Branding Campaign →
            </a>
            <a href="#projects" className="btn btn-ghost">
              See Full Gallery
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
