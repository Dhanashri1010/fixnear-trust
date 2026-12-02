// ===================================================================
// FixNear Trust - Home-Service Worker Animated Background
// Thin outline illustrations of verified technicians at work (plumber,
// electrician, AC specialist, handyman) in calm low-opacity forest green.
// Pure CSS animations, non-interactive (pointer-events: none).
// ===================================================================

import React from 'react';

export default function AnimatedBackground({ intensity = 'normal' }) {
  const isSubtle = intensity === 'subtle';

  return (
    <div
      className={`fn-animated-bg ${isSubtle ? 'fn-bg-subtle' : ''}`}
      aria-hidden="true"
    >
      {/* Faint soft background dot texture */}
      <div className="fn-bg-grid" />

      {/* Top-Left: Plumber with Cap Tightening Household Pipe */}
      <svg
        className="fn-motif fn-motif-plumber fn-anim-float-slow"
        viewBox="0 0 180 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Household pipe & valve */}
        <path
          d="M14 116H64C72 116 78 110 78 102V74H108"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 126H68C80 126 88 118 88 106V84H108"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="40" y="112" width="6" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        {/* Worker head & cap */}
        <circle cx="128" cy="42" r="11" stroke="currentColor" strokeWidth="1.65" />
        <path d="M117 39C118 31 124 27 131 28C136 29 139 33 140 38H113" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        {/* Torso & kneeling legs */}
        <path
          d="M126 54L114 82L134 96L154 96M134 96L134 126M114 82L98 118"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Animated wrenching arm & tool */}
        <g className="fn-worker-wrench" style={{ transformOrigin: '118px 66px' }}>
          <path
            d="M118 66L92 78"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M84 72L92 78L88 86"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="79" r="5" stroke="currentColor" strokeWidth="1.4" />
        </g>
      </svg>

      {/* Top-Right: Electrician Fixing Home Ceiling Lamp */}
      <svg
        className="fn-motif fn-motif-electrician fn-anim-float-alt"
        viewBox="0 0 185 155"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pendant lamp cord & shade */}
        <path d="M62 12V36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M46 48C46 39 53 35 62 35C71 35 78 39 78 48H46Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        <circle cx="62" cy="52" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        {/* Pulsing light aura */}
        <g className="fn-light-pulse" style={{ transformOrigin: '62px 52px' }}>
          <path
            d="M62 63V70M46 58L41 63M78 58L83 63"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
        {/* Electrician standing on step stool reaching up */}
        <circle cx="114" cy="48" r="10.5" stroke="currentColor" strokeWidth="1.65" />
        <path d="M104 44C106 37 112 34 119 36C123 37 125 40 125 44H101" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        <path
          d="M112 59V94L100 126M112 94L126 126"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Step stool */}
        <path d="M90 126H136M94 126L88 144M132 126L138 144M92 135H134" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        {/* Animated reaching arm with insulated tester */}
        <g className="fn-worker-reach" style={{ transformOrigin: '108px 66px' }}>
          <path d="M108 66L86 58L74 53" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 53L67 51" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>

      {/* Mid-Left: AC Specialist Servicing Home Wall Unit (desktop) */}
      <svg
        className="fn-motif fn-motif-ac-tech fn-bg-desktop-only fn-anim-float-slow"
        viewBox="0 0 185 145"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Wall-mounted AC unit */}
        <rect x="20" y="22" width="96" height="34" rx="6" stroke="currentColor" strokeWidth="1.65" />
        <path d="M30 45H106" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <circle cx="100" cy="32" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        {/* Animated cool air waves */}
        <g className="fn-air-wave">
          <path
            d="M42 64C39 70 44 74 41 80M66 64C63 70 68 74 65 80M90 64C87 70 92 74 89 80"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
        {/* AC technician checking louver */}
        <circle cx="142" cy="54" r="10" stroke="currentColor" strokeWidth="1.65" />
        <path d="M132 51C133 45 138 42 145 43C150 44 152 47 153 51H130" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M142 65V98L131 128M142 98L154 128" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <g className="fn-worker-reach" style={{ transformOrigin: '138px 72px' }}>
          <path d="M138 72L118 58L108 50" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>

      {/* Mid-Right: Verified Home Protection Shield */}
      <svg
        className="fn-motif fn-motif-shield fn-anim-float-alt"
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M55 14L88 27V51C88 72 74 88 55 95C36 88 22 72 22 51V27L55 14Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 53L55 37L74 53M42 48V70H68V48"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 61L53 66L63 55"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Bottom-Left: Handyman with Repair Toolbox Entering Home */}
      <svg
        className="fn-motif fn-motif-handyman fn-anim-float-slow"
        viewBox="0 0 185 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Home outline */}
        <path d="M16 58L58 24L100 58" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 49V118H88V49" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="47" y="76" width="22" height="42" rx="2" stroke="currentColor" strokeWidth="1.45" />
        {/* Walking repair specialist carrying toolbox */}
        <circle cx="136" cy="46" r="10" stroke="currentColor" strokeWidth="1.65" />
        <path d="M126 42C128 36 134 34 140 35C144 36 146 39 147 42H124" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M135 57V90L123 118M135 90L148 118"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Carrying arm & toolbox */}
        <g className="fn-worker-wrench" style={{ transformOrigin: '138px 66px' }}>
          <path d="M138 66L154 84" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
          <rect x="145" y="88" width="24" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.55" />
          <path d="M153 88V84H161V88" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        {/* Wave hello / wrench */}
        <path d="M131 66L114 78" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>

      {/* Bottom-Right: Craftsman Wrench & Service Checklist (desktop) */}
      <svg
        className="fn-motif fn-motif-tools fn-bg-desktop-only fn-anim-drift-tilt"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Checklist card */}
        <rect x="20" y="20" width="56" height="76" rx="6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M36 20V16H60V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 42L35 47L44 38M50 43H66" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 60L35 65L44 56M50 61H66" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 78L35 83L44 74M50 79H62" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Wrench overlapping cleanly */}
        <path
          d="M90 38C85.5 38 82 41.5 82 46C82 47.4 82.3 48.7 82.9 49.8L60 72.7C58.4 74.3 58.4 76.9 60 78.5L61.5 80C63.1 81.6 65.7 81.6 67.3 80L90.2 57.1C91.3 57.7 92.6 58 94 58C98.5 58 102 54.5 102 50C102 48.3 101.5 46.8 100.7 45.5L95.5 50.7L89.3 44.5L94.5 39.3C93.2 38.5 91.7 38 90 38Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
