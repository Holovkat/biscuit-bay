import React from 'react';

/**
 * Shared SVG <defs> for Biscuit Bay.
 * All landmarks, backdrops, waves, and characters reference these filters,
 * gradients, and patterns so parallel agent layers bake into one cohesive world.
 */
export const SceneDefs: React.FC = () => (
  <defs>
    {/* ==================== FILTERS ==================== */}

    {/* Subtle baked-gingerbread cookie speckle & crumb warmth */}
    <filter id="biscuit-grain" x="-4%" y="-4%" width="108%" height="108%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.72"
        numOctaves="2"
        seed="14"
        result="noise"
      />
      <feColorMatrix
        type="matrix"
        in="noise"
        values="
          0.35 0    0    0 0.25
          0    0.22 0    0 0.14
          0    0    0.10 0 0.05
          0    0    0    0.18 0
        "
        result="tintedNoise"
      />
      <feComposite in="tintedNoise" in2="SourceAlpha" operator="in" result="clippedNoise" />
      <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply" />
    </filter>

    {/* Raised piped royal-icing drop shadow */}
    <filter id="icing-shadow" x="-12%" y="-12%" width="128%" height="132%">
      <feDropShadow
        dx="0"
        dy="2.2"
        stdDeviation="1.6"
        floodColor="#5A2D12"
        floodOpacity="0.42"
      />
    </filter>

    {/* Cozy hearth window & fairy-light warm amber bloom */}
    <filter id="warm-glow" x="-45%" y="-45%" width="190%" height="190%">
      <feGaussianBlur stdDeviation="5.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    {/* Golden interactive hover & selected highlight halo */}
    <filter id="landmark-hover-glow" x="-16%" y="-16%" width="132%" height="132%">
      <feDropShadow
        dx="0"
        dy="0"
        stdDeviation="7"
        floodColor="#FFD166"
        floodOpacity="0.82"
      />
      <feDropShadow
        dx="0"
        dy="4"
        stdDeviation="4"
        floodColor="#3B1F0E"
        floodOpacity="0.32"
      />
    </filter>

    {/* Soft contact shadow grounding buildings, sandcastles & critters */}
    <filter id="soft-shadow" x="-20%" y="-25%" width="140%" height="160%">
      <feGaussianBlur stdDeviation="6" />
    </filter>

    {/* ==================== GRADIENTS ==================== */}

    {/* Warm baked gingerbread biscuit (primary) */}
    <linearGradient id="gingerbread-base" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#D48C4F" />
      <stop offset="52%" stopColor="#B86B35" />
      <stop offset="100%" stopColor="#944D20" />
    </linearGradient>

    {/* Deep toasted gingerbread crust & eaves */}
    <linearGradient id="gingerbread-dark" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#9E5626" />
      <stop offset="55%" stopColor="#7C3F19" />
      <stop offset="100%" stopColor="#5A2B0E" />
    </linearGradient>

    {/* Golden-baked sunlit gingerbread highlights */}
    <linearGradient id="gingerbread-light" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#EAB076" />
      <stop offset="55%" stopColor="#D48C4F" />
      <stop offset="100%" stopColor="#B86B35" />
    </linearGradient>

    {/* Glossy piped royal-icing cream */}
    <linearGradient id="icing-cream" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="55%" stopColor="#FFF8EE" />
      <stop offset="100%" stopColor="#F2DFC2" />
    </linearGradient>

    {/* Cozy golden interior window glow */}
    <radialGradient id="window-warm-glow" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stopColor="#FFFBE0" />
      <stop offset="48%" stopColor="#FFD166" />
      <stop offset="100%" stopColor="#EA8C38" />
    </radialGradient>

    {/* Glossy holly & surf-club candy red */}
    <linearGradient id="candy-red" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#F25252" />
      <stop offset="55%" stopColor="#D63333" />
      <stop offset="100%" stopColor="#9E1D1D" />
    </linearGradient>

    {/* Aussie surf-patrol gold */}
    <linearGradient id="patrol-gold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFE169" />
      <stop offset="55%" stopColor="#F5C43B" />
      <stop offset="100%" stopColor="#D4961B" />
    </linearGradient>

    {/* Cinnamon-stick timber for jetty, posts & bark */}
    <linearGradient id="wood-cinnamon" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#B26634" />
      <stop offset="45%" stopColor="#8A471E" />
      <stop offset="100%" stopColor="#5D2D11" />
    </linearGradient>

    {/* Pacific surf turquoise water */}
    <linearGradient id="ocean-turquoise" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#4CD2DC" />
      <stop offset="46%" stopColor="#1BA8B8" />
      <stop offset="100%" stopColor="#0E6E84" />
    </linearGradient>

    {/* Golden brown-sugar coastal beach sand */}
    <linearGradient id="sand-brown-sugar" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#F2C47F" />
      <stop offset="54%" stopColor="#E5A95E" />
      <stop offset="100%" stopColor="#C9843B" />
    </linearGradient>

    {/* Cape Cinnamon Lighthouse sweeping amber light beam */}
    <linearGradient id="lighthouse-beam" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stopColor="#FFF5C2" stopOpacity="0.88" />
      <stop offset="35%" stopColor="#FFD166" stopOpacity="0.46" />
      <stop offset="78%" stopColor="#FFB84D" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
    </linearGradient>

    {/* Bonus cohesive coastal gradients for foliage & pavlova meringue */}
    <linearGradient id="gum-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#639873" />
      <stop offset="55%" stopColor="#4A7C59" />
      <stop offset="100%" stopColor="#2F5940" />
    </linearGradient>

    <linearGradient id="meringue-swirl" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="68%" stopColor="#FFF5E6" />
      <stop offset="100%" stopColor="#E9C89B" />
    </linearGradient>

    {/* ==================== PATTERNS ==================== */}

    {/* Peppermint red & white diagonal candy stripe */}
    <pattern
      id="candy-stripe-red-white"
      width="20"
      height="20"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(35)"
    >
      <rect width="20" height="20" fill="#FFF8EE" />
      <rect width="10" height="20" fill="#D63333" />
      <rect x="0" y="0" width="2" height="20" fill="#F26B6B" opacity="0.45" />
    </pattern>

    {/* Surf Life Saving Club red & patrol-gold vertical stripes */}
    <pattern
      id="candy-stripe-patrol"
      width="24"
      height="24"
      patternUnits="userSpaceOnUse"
    >
      <rect width="24" height="24" fill="#F5C43B" />
      <rect width="12" height="24" fill="#D63333" />
      <rect x="11" width="1.5" height="24" fill="#FFF8EE" opacity="0.55" />
    </pattern>

    {/* Classic Aussie BBQ red & white gingham picnic tablecloth */}
    <pattern
      id="picnic-gingham"
      width="16"
      height="16"
      patternUnits="userSpaceOnUse"
    >
      <rect width="16" height="16" fill="#FFF8EE" />
      <rect width="8" height="16" fill="#D63333" opacity="0.48" />
      <rect width="16" height="8" fill="#D63333" opacity="0.48" />
      <rect width="8" height="8" fill="#B62424" opacity="0.55" />
    </pattern>
  </defs>
);
