/**
 * Portrait-proportioned vintage cartographic map of Palembang & Sungai Musi
 * Crafted specifically to sit seamlessly behind two overlapping Polaroids in a 9:16 storybook frame.
 */
export function PalembangMapSvg() {
  return (
    <svg
      viewBox="0 0 460 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover select-none pointer-events-none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="460" height="800" fill="#F5EEE2" />

      {/* Subtle archival lat/lon grid */}
      <g stroke="#CBBBA7" strokeWidth="0.6" strokeOpacity="0.48">
        <line x1="0" y1="120" x2="460" y2="120" />
        <line x1="0" y1="260" x2="460" y2="260" />
        <line x1="0" y1="400" x2="460" y2="400" />
        <line x1="0" y1="540" x2="460" y2="540" />
        <line x1="0" y1="680" x2="460" y2="680" />
        <line x1="95" y1="0" x2="95" y2="800" />
        <line x1="230" y1="0" x2="230" y2="800" />
        <line x1="365" y1="0" x2="365" y2="800" />
      </g>

      {/* Delicate Palembang street capillaries */}
      <g stroke="#C1B09E" strokeWidth="0.9" strokeOpacity="0.38">
        <path d="M-10 180 Q 140 150, 270 215 T 470 175" />
        <path d="M-10 95 Q 190 120, 470 85" />
        <path d="M55 0 Q 82 220, 62 430 T 95 800" />
        <path d="M195 0 Q 215 210, 255 380 T 205 800" />
        <path d="M355 0 Q 332 230, 378 440 T 345 800" />
        <path d="M-10 580 Q 175 535, 310 595 T 470 555" />
        <path d="M30 695 Q 230 650, 440 705" />
      </g>

      {/* Topographic contour rings */}
      <g stroke="#CBBAA6" strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.55">
        <ellipse cx="90" cy="185" rx="75" ry="42" />
        <ellipse cx="90" cy="185" rx="46" ry="24" />
        <ellipse cx="375" cy="595" rx="84" ry="46" />
        <ellipse cx="375" cy="595" rx="52" ry="28" />
      </g>

      {/* Winding Sungai Musi (Musi River) sweeping diagonally through the spread */}
      <path
        d="M-30 470 C 65 440, 120 495, 205 425 C 280 362, 345 340, 490 385"
        stroke="#DFD3C2"
        strokeWidth="58"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M-30 470 C 65 440, 120 495, 205 425 C 280 362, 345 340, 490 385"
        stroke="#ECE3D4"
        strokeWidth="34"
        strokeLinecap="round"
      />
      {/* Sungai Ogan fork */}
      <path
        d="M235 405 C 275 510, 255 620, 310 810"
        stroke="#DFD3C2"
        strokeWidth="22"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* River ripples */}
      <g stroke="#A69482" strokeWidth="0.85" strokeOpacity="0.4" strokeLinecap="round">
        <path d="M35 462 Q 72 454, 110 466" />
        <path d="M180 434 Q 218 408, 256 392" />
        <path d="M325 362 Q 368 358, 412 370" />
      </g>

      {/* Subtle Ampera Bridge symbol across Sungai Musi */}
      <g stroke="#9B2847" strokeOpacity="0.48" strokeWidth="1.2">
        <line x1="210" y1="364" x2="246" y2="438" />
        <line x1="219" y1="360" x2="255" y2="434" />
        <path d="M214 378 L 228 371 M225 402 L 239 395 M236 424 L 250 417" />
      </g>

      {/* Romantic curved red-thread route connecting Polaroid 1 -> Polaroid 2 */}
      <path
        d="M128 295 C 235 235, 345 320, 315 440"
        stroke="#9B2847"
        strokeWidth="1.7"
        strokeDasharray="5 5"
        strokeOpacity="0.65"
        fill="none"
      />

      {/* Pin nodes */}
      <circle cx="128" cy="295" r="10" fill="#9B2847" fillOpacity="0.12" />
      <circle cx="128" cy="295" r="3.8" fill="#9B2847" />
      <circle cx="315" cy="440" r="10" fill="#9B2847" fillOpacity="0.12" />
      <circle cx="315" cy="440" r="3.8" fill="#9B2847" />

      {/* Compass rose top-right */}
      <g transform="translate(396, 108)" stroke="#8A7668" strokeOpacity="0.5" strokeWidth="0.85">
        <circle cx="0" cy="0" r="24" />
        <circle cx="0" cy="0" r="19" strokeDasharray="2 3" />
        <path d="M0 -30 L0 30 M-30 0 L30 0" />
        <path d="M0 -21 L4.5 -4.5 L21 0 L4.5 4.5 L0 21 L-4.5 4.5 L-21 0 L-4.5 -4.5 Z" fill="#F5EEE2" />
        <path d="M0 -21 L4 -4 L0 0 Z" fill="#9B2847" fillOpacity="0.6" stroke="none" />
        <text
          x="0"
          y="-33"
          textAnchor="middle"
          fill="#7D6A5D"
          fontSize="9"
          fontFamily="Cormorant Garamond, serif"
        >
          U
        </text>
      </g>

      {/* Subtle cartographic script labels */}
      <g fill="#7C695C" fillOpacity="0.55" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
        <text x="292" y="376" fontSize="13.5" letterSpacing="2">
          Sungai Musi
        </text>
        <text x="148" y="392" fontSize="10.5" letterSpacing="1">
          Ampera
        </text>
      </g>
    </svg>
  );
}
