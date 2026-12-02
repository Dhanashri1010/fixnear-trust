// ===================================================================
// FixNear Trust - Subtle Architectural & Home-Service Animated Background
// Thin outline SVG motifs (homes, tools, gears, shields, circuits, pipes)
// Pure CSS animations, low-opacity forest-green tokens, zero interaction block
// ===================================================================

import React from 'react';

export default function AnimatedBackground({ intensity = 'normal' }) {
  const isSubtle = intensity === 'subtle';

  return (
    <div
      className={`fn-animated-bg ${isSubtle ? 'fn-bg-subtle' : ''}`}
      aria-hidden="true"
    >
      {/* Faint architectural engineering dot grid */}
      <div className="fn-bg-grid" />

      {/* Top-Left: House Structure Outline */}
      <svg
        className="fn-motif fn-motif-house fn-anim-float-slow"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 56L60 20L104 56"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 47V98H92V47"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="49"
          y="68"
          width="22"
          height="30"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <rect
          x="35"
          y="56"
          width="10"
          height="10"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="75"
          y="56"
          width="10"
          height="10"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M84 36V24H92V43"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Top-Right: Electrical Circuit Traces & Breaker Node */}
      <svg
        className="fn-motif fn-motif-circuit fn-anim-breathe"
        viewBox="0 0 220 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="fn-circuit-line"
          d="M12 28H84L104 48H174"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="fn-circuit-line fn-circuit-line-alt"
          d="M36 92H98L122 68H198"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M68 28V60L84 76H132"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 4"
        />
        <circle cx="12" cy="28" r="3.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="178" cy="48" r="4" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="32" cy="92" r="3.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="202" cy="68" r="4" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M148 16L141 28H150L144 40"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Upper-Mid Left: Dual Interlocking Precision Gears (desktop) */}
      <svg
        className="fn-motif fn-motif-gears fn-bg-desktop-only"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="fn-gear-cw" style={{ transformOrigin: '46px 50px' }}>
          <circle cx="46" cy="50" r="16" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="46" cy="50" r="6" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M46 28V34M46 66V72M24 50H30M62 50H68M30.5 34.5L34.7 38.7M57.3 61.3L61.5 65.5M61.5 34.5L57.3 38.7M34.7 61.3L30.5 65.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
        <g className="fn-gear-ccw" style={{ transformOrigin: '80px 76px' }}>
          <circle cx="80" cy="76" r="11" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="80" cy="76" r="4" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M80 61V65M80 87V91M65 76H69M91 76H95M69.4 65.4L72.2 68.2M87.8 83.8L90.6 86.6M90.6 65.4L87.8 68.2M72.2 83.8L69.4 86.6"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Mid-Right: Verification Shield & Checkmark */}
      <svg
        className="fn-motif fn-motif-shield fn-anim-float-alt"
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M48 12L78 24V46C78 65 65 79 48 85C31 79 18 65 18 46V24L48 12Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 20L70 29V46C70 60.5 60.5 71.5 48 76.5C35.5 71.5 26 60.5 26 46V29L48 20Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M37 49L44.5 56.5L60 40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Lower-Left: Plumbing Pipes, Elbows & Valve Connector */}
      <svg
        className="fn-motif fn-motif-pipes fn-anim-breathe"
        viewBox="0 0 210 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 94H64C72 94 78 88 78 80V44C78 36 84 30 92 30H148"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M16 104H68C80 104 88 96 88 84V48C88 42 92 40 98 40H148"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Pipe Flange Collars */}
        <rect x="44" y="90" width="6" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="116" y="26" width="6" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        {/* Valve Wheel */}
        <circle cx="83" cy="64" r="9" stroke="currentColor" strokeWidth="1.3" />
        <path d="M83 55V73M74 64H92" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        {/* Water drop hint */}
        <path
          d="M168 42C168 42 177 54 177 60C177 65 173 69 168 69C163 69 159 65 159 60C159 54 168 42 168 42Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Bottom-Right: Crossed Wrench & Screwdriver Precision Tools */}
      <svg
        className="fn-motif fn-motif-tools fn-anim-drift-tilt"
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Wrench */}
        <path
          d="M72 22C65.5 22 60 27.5 60 34C60 35.8 60.4 37.5 61.1 39L30 70.1C27.8 72.3 27.8 75.9 30 78.1L31.9 80C34.1 82.2 37.7 82.2 39.9 80L71 48.9C72.5 49.6 74.2 50 76 50C82.5 50 88 44.5 88 38C88 35.8 87.4 33.8 86.3 32L79.5 38.8L71.2 30.5L78 23.7C76.2 22.6 74.2 22 72 22Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Screwdriver */}
        <path
          d="M28 28L50 50M60 60L76 76C78.5 78.5 82.5 78.5 85 76C87.5 73.5 87.5 69.5 85 67L69 51"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 26L26 22L31 27L27 31L22 26Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Mid-Center-Right: Subtle AC / Airflow Louvers & Thermostat Line (desktop only) */}
      <svg
        className="fn-motif fn-motif-airflow fn-bg-desktop-only fn-anim-float-slow"
        viewBox="0 0 120 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="16" y="14" width="88" height="32" rx="6" stroke="currentColor" strokeWidth="1.25" />
        <path d="M26 36H94" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <circle cx="88" cy="24" r="2.2" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M36 54C34 59 38 63 36 68M60 54C58 59 62 63 60 68M84 54C82 59 86 63 84 68"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-Center-Left: Small Home + Wrench Maintenance Node (desktop only) */}
      <svg
        className="fn-motif fn-motif-blueprint-node fn-bg-desktop-only fn-anim-float-alt"
        viewBox="0 0 90 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="45" cy="45" r="32" stroke="currentColor" strokeWidth="1.1" strokeDasharray="5 5" />
        <path
          d="M27 46L45 31L63 46M33 42V61H57V42"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
