import React from 'react';
import type { PavlovaWavesProps } from '../types/village';
import './atmosphere.css';

interface CoconutFleck {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  fill: string;
}

/** Toasted golden coconut & brown-sugar flecks sprinkled across the pavlova meringue wave crest */
const TOASTED_COCONUT_FLECKS: CoconutFleck[] = [
  { x: 24, y: 656, rx: 3.2, ry: 1.7, rot: -22, fill: '#D98E41' },
  { x: 46, y: 618, rx: 2.8, ry: 1.5, rot: 16, fill: '#C2742B' },
  { x: 74, y: 590, rx: 3.4, ry: 1.8, rot: -12, fill: '#E39F52' },
  { x: 106, y: 570, rx: 2.7, ry: 1.4, rot: 28, fill: '#B86B2B' },
  { x: 138, y: 556, rx: 3.5, ry: 1.7, rot: -8, fill: '#DE9648' },
  { x: 174, y: 548, rx: 2.9, ry: 1.6, rot: 18, fill: '#C97A31' },
  { x: 212, y: 548, rx: 3.2, ry: 1.6, rot: -18, fill: '#E5A456' },
  { x: 248, y: 556, rx: 2.8, ry: 1.5, rot: 24, fill: '#BA6D29' },
  { x: 286, y: 568, rx: 3.3, ry: 1.7, rot: -14, fill: '#DD9547' },
  { x: 322, y: 586, rx: 2.6, ry: 1.4, rot: 32, fill: '#C6782F' },
  { x: 356, y: 610, rx: 3.0, ry: 1.6, rot: -26, fill: '#E29E50' },
  { x: 378, y: 642, rx: 2.6, ry: 1.4, rot: 14, fill: '#B86927' },
  { x: 58, y: 688, rx: 3.1, ry: 1.6, rot: -30, fill: '#D48A3E' },
  { x: 96, y: 642, rx: 2.5, ry: 1.3, rot: 20, fill: '#E6A65A' },
  { x: 148, y: 592, rx: 2.6, ry: 1.4, rot: -15, fill: '#C87A32' },
  { x: 32, y: 782, rx: 3.4, ry: 1.7, rot: 12, fill: '#D98E41' },
  { x: 76, y: 816, rx: 2.9, ry: 1.5, rot: -18, fill: '#C0712A' },
  { x: 126, y: 842, rx: 3.2, ry: 1.6, rot: 22, fill: '#E4A154' },
  { x: 182, y: 856, rx: 2.7, ry: 1.4, rot: -10, fill: '#BA6D29' },
];

/**
 * Layer 4a — Iconic curling Pavlova-Meringue Surf Wave framing Surfing Santa (x: 145..395, y: 590..835),
 * lacy piped-meringue shoreline foam along the brown-sugar beach, and gentle ripples under the jetty.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const PavlovaWaves: React.FC<PavlovaWavesProps> = ({ timeOfDay }) => {
  const isNight = timeOfDay === 'night';
  const isTwilight = timeOfDay === 'twilight';

  const meringueTint = isNight ? '#DFECFA' : '#FFF8EE';
  const foamSparkleColor = isNight ? '#A8DCF0' : isTwilight ? '#FFECC2' : '#FFFFFF';

  return (
    <g id="layer-pavlova-waves" data-time-of-day={timeOfDay} pointerEvents="none">
      <defs>
        {/* Translucent sunlit Pacific wave barrel hollow */}
        <linearGradient id="pav-barrel-arvo" x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#6EF0E6" />
          <stop offset="34%" stopColor="#26BCC8" />
          <stop offset="72%" stopColor="#12899E" />
          <stop offset="100%" stopColor="#0A5C75" />
        </linearGradient>

        <linearGradient id="pav-barrel-night" x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#2A8CA3" />
          <stop offset="40%" stopColor="#14637C" />
          <stop offset="80%" stopColor="#0B3F59" />
          <stop offset="100%" stopColor="#07283D" />
        </linearGradient>

        {/* Luminous emerald-aqua inner curl glow */}
        <radialGradient id="pav-tube-glow" cx="55%" cy="32%" r="52%">
          <stop offset="0%" stopColor="#94FBF0" stopOpacity="0.82" />
          <stop offset="45%" stopColor="#35CBD4" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#0F778D" stopOpacity="0" />
        </radialGradient>

        {/* Whipped pavlova meringue piping gradient */}
        <linearGradient id="pav-meringue-crest" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#FFF7EC" />
          <stop offset="88%" stopColor="#F5DFC2" />
          <stop offset="100%" stopColor="#E4BE8F" />
        </linearGradient>

        <linearGradient id="pav-meringue-night" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EAF4FF" />
          <stop offset="60%" stopColor="#CFE2F5" />
          <stop offset="100%" stopColor="#9BB8D6" />
        </linearGradient>
      </defs>

      {/* ==================== 1. CURLING PAVLOVA-MERINGUE SURF WAVE (x: -45..465, y: 520..910) ==================== */}
      <g id="pavlova-surf-wave" className="atmo-wave-swell">
        {/* Turquoise Wave Barrel sweeping dramatically behind & beneath Surfing Santa */}
        <path
          d="M -200 905
             L -200 740
             C -110 660 -15 612 118 574
             C 202 538 318 548 396 626
             C 424 654 434 688 416 710
             C 372 686 312 694 276 742
             C 242 786 276 838 358 860
             L 342 915 L -200 915 Z"
          fill={isNight ? 'url(#pav-barrel-night)' : 'url(#pav-barrel-arvo)'}
        />

        {/* Sunlit glowing aqua translucency inside the curling wave tube */}
        <path
          d="M 28 840
             C 56 712 114 624 202 598
             C 278 575 352 604 398 662
             C 345 654 278 676 238 732
             C 200 784 218 838 278 868
             L 24 878 Z"
          fill="url(#pav-tube-glow)"
          opacity={isNight ? 0.34 : 0.85}
        />

        {/* Deep concave barrel shadow tucked right under the meringue lip */}
        <path
          d="M 96 638 C 178 588 286 588 372 646 C 314 630 225 642 162 698 C 118 736 92 790 88 836 C 64 764 66 684 96 638 Z"
          fill="#074B63"
          opacity={isNight ? 0.56 : 0.38}
        />

        {/* Sweeping dynamic ocean-wall streak lines following the barrel curve */}
        <g
          fill="none"
          stroke={isNight ? '#5EC3D9' : '#B8FCF8'}
          strokeLinecap="round"
          opacity={isNight ? 0.38 : 0.62}
        >
          <path d="M 48 806 C 66 716 112 642 184 614" strokeWidth="3.2" />
          <path d="M 98 830 C 112 738 158 666 238 634" strokeWidth="2.6" />
          <path d="M 152 842 C 166 764 214 694 294 662" strokeWidth="2.4" />
          <path d="M 218 836 C 234 776 276 724 344 698" strokeWidth="2.0" />
        </g>

        {/* Whipped-Meringue Piped Crest Swirls curling over the wave lip */}
        <g className="atmo-crest-bob" filter="url(#icing-shadow)">
          {/* Main lush whipped pavlova meringue body */}
          <path
            d="M -45 772
               C -28 696 -4 632 42 588
               C 58 572 72 558 96 552
               C 110 536 138 526 164 534
               C 188 520 226 520 252 534
               C 286 528 324 542 344 566
               C 374 568 402 590 408 620
               C 426 632 436 658 424 680
               C 412 698 386 704 368 690
               C 386 678 388 656 372 642
               C 356 628 334 628 318 638
               C 330 618 322 596 298 588
               C 268 578 232 584 204 598
               C 162 588 118 614 96 652
               C 68 698 54 748 48 806
               C 18 804 -18 794 -45 772 Z"
            fill={isNight ? 'url(#pav-meringue-night)' : 'url(#pav-meringue-crest)'}
            stroke={meringueTint}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Sculpted pastry-tip meringue ridges & glossy piping curls */}
          <path
            d="M 16 686 C 34 624 80 572 146 552 C 204 536 276 544 334 584 C 364 604 388 634 396 664"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
            opacity={isNight ? 0.65 : 0.92}
          />
          <path
            d="M 52 612 C 88 576 138 560 192 562 M 234 552 C 278 552 322 572 356 604"
            fill="none"
            stroke="#E7C292"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={isNight ? 0.35 : 0.72}
          />
          {/* Iconic curled meringue tip spiral at the leading wave lip */}
          <path
            d="M 358 632 C 384 626 408 644 406 666 C 404 684 386 692 372 682 C 362 674 366 660 378 660"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Secondary meringue swirl peak near top-left */}
          <path
            d="M 74 586 C 98 564 134 558 158 574 C 138 578 118 592 104 612"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            opacity="0.88"
          />
        </g>

        {/* Frothy foreground whipped-meringue whitewater surging beneath Surfing Santa */}
        <g filter="url(#icing-shadow)">
          <path
            d="M -200 818
               C -125 802 -65 808 -20 816
               C 14 798 44 808 68 826
               C 98 808 136 814 162 836
               C 198 818 242 824 274 846
               C 312 830 356 838 386 858
               C 418 852 448 866 462 886
               C 424 904 368 908 312 912
               L -200 918 Z"
            fill={isNight ? 'url(#pav-meringue-night)' : 'url(#pav-meringue-crest)'}
          />
          {/* Glossy swirling whitewater piping loops */}
          <path
            d="M -18 842 Q 38 824 88 848 Q 142 828 198 854 Q 254 836 314 862 Q 368 848 424 876"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.4"
            strokeLinecap="round"
            opacity={isNight ? 0.68 : 0.94}
          />
          {/* Lacy seafoam cutout peek-throughs */}
          <ellipse cx="118" cy="872" rx="18" ry="6" fill="#1BA8B8" opacity={isNight ? 0.35 : 0.52} />
          <ellipse cx="242" cy="878" rx="22" ry="6.5" fill="#1BA8B8" opacity={isNight ? 0.35 : 0.5} />
          <ellipse cx="352" cy="884" rx="15" ry="5" fill="#1BA8B8" opacity={isNight ? 0.35 : 0.48} />
        </g>

        {/* Toasted Golden Coconut & Brown-Sugar Flecks sparkling on the meringue wave */}
        <g id="pavlova-coconut-flecks" opacity={isNight ? 0.55 : 0.92}>
          {TOASTED_COCONUT_FLECKS.map((fleck, idx) => (
            <ellipse
              key={idx}
              cx={fleck.x}
              cy={fleck.y}
              rx={fleck.rx}
              ry={fleck.ry}
              fill={fleck.fill}
              transform={`rotate(${fleck.rot} ${fleck.x} ${fleck.y})`}
            />
          ))}
        </g>

        {/* Flying whipped-meringue sea-spray droplets off the curling crest */}
        <g fill={foamSparkleColor}>
          {[
            { cx: 368, cy: 562, r: 3.6, delay: 0.1 },
            { cx: 394, cy: 580, r: 2.8, delay: 0.6 },
            { cx: 422, cy: 598, r: 4.0, delay: 1.1 },
            { cx: 440, cy: 626, r: 2.6, delay: 0.4 },
            { cx: 452, cy: 652, r: 3.2, delay: 1.5 },
            { cx: 432, cy: 678, r: 2.4, delay: 0.9 },
            { cx: 344, cy: 540, r: 2.5, delay: 1.8 },
            { cx: 416, cy: 566, r: 2.1, delay: 0.3 },
          ].map((drop, idx) => (
            <circle
              key={idx}
              className="atmo-star-twinkle"
              cx={drop.cx}
              cy={drop.cy}
              r={drop.r}
              style={
                {
                  '--star-dur': '2.8s',
                  '--star-delay': `${drop.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </g>

      {/* ==================== 2. PIPED-MERINGUE SHORELINE FOAM LINES (x: 235..1075, y: 645..785) ==================== */}
      <g id="pavlova-shoreline-foam">
        {/* Outer translucent aqua-white wash layer */}
        <g className="atmo-foam-surge-1">
          <path
            d="M 275 724
               Q 365 738 458 742
               Q 568 748 682 742
               Q 808 734 918 706
               Q 998 684 1052 652"
            fill="none"
            stroke="#D6FBFF"
            strokeWidth="13"
            strokeLinecap="round"
            opacity={isNight ? 0.18 : 0.34}
          />
          {/* Primary lacy piped-meringue shoreline swash */}
          <path
            d="M 282 720
               C 318 718 338 734 374 732
               C 412 730 432 744 472 740
               C 514 736 538 748 582 742
               C 626 736 654 746 696 738
               C 742 730 772 736 814 724
               C 856 712 886 716 926 700
               C 964 686 994 684 1026 664"
            fill="none"
            stroke={meringueTint}
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          {/* Crisp white specular piping dots along the crest */}
          <path
            d="M 304 722 Q 368 732 444 738 M 516 740 Q 602 742 686 738 M 756 730 Q 848 720 946 694"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity={isNight ? 0.55 : 0.9}
          />
        </g>

        {/* Secondary receding foam ribbon closer to the foreground bay */}
        <g className="atmo-foam-surge-2">
          <path
            d="M 332 752
               C 386 748 424 764 478 760
               C 536 756 578 768 638 762
               C 698 756 742 762 798 748
               C 856 734 896 736 948 716"
            fill="none"
            stroke={meringueTint}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeDasharray="32 14 18 10"
            opacity={isNight ? 0.42 : 0.78}
          />
        </g>

        {/* Third delicate inner wave wash near sandcastle & kangaroos */}
        <g className="atmo-foam-surge-3">
          <path
            d="M 418 712
               C 464 718 504 714 548 720
               C 596 726 642 718 692 720
               C 742 722 786 712 832 702"
            fill="none"
            stroke="#FFF8EE"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={isNight ? 0.35 : 0.68}
          />
        </g>
      </g>

      {/* ==================== 3. JETTY PILING RIPPLES & SPARKLES (x: 915..1600, y: 650..855) ==================== */}
      <g id="pavlova-jetty-ripples">
        {/* Concentric lapping water rings beneath Candy-Cane Jetty piling & tinnie zones */}
        {[
          { cx: 976, cy: 736, rx: 28, ry: 7.5, dur: 4.2, delay: 0.2 },
          { cx: 1084, cy: 752, rx: 34, ry: 8.5, dur: 4.8, delay: 1.0 },
          { cx: 1196, cy: 778, rx: 46, ry: 10.5, dur: 4.5, delay: 0.5 },
          { cx: 1324, cy: 794, rx: 38, ry: 9.0, dur: 5.1, delay: 1.6 },
          { cx: 1456, cy: 782, rx: 32, ry: 8.0, dur: 4.4, delay: 0.8 },
          { cx: 1236, cy: 822, rx: 52, ry: 11.0, dur: 5.4, delay: 1.9 },
        ].map((ring, idx) => (
          <g
            key={idx}
            className="atmo-jetty-ripple"
            style={
              {
                '--ripple-dur': `${ring.dur}s`,
                '--ripple-delay': `${ring.delay}s`,
              } as React.CSSProperties
            }
          >
            <ellipse
              cx={ring.cx}
              cy={ring.cy}
              rx={ring.rx}
              ry={ring.ry}
              fill="none"
              stroke={meringueTint}
              strokeWidth="2.2"
              opacity={isNight ? 0.38 : 0.66}
            />
            <ellipse
              cx={ring.cx}
              cy={ring.cy + 1.5}
              rx={ring.rx * 0.62}
              ry={ring.ry * 0.56}
              fill="none"
              stroke={isNight ? '#FFE08A' : '#A9F9FC'}
              strokeWidth="1.6"
              opacity={isNight ? 0.5 : 0.55}
            />
          </g>
        ))}

        {/* Gentle foam lapping along the far-right gingerbread boulders */}
        <path
          className="atmo-foam-surge-2"
          d="M 1408 654 C 1452 648 1496 662 1544 658 C 1574 656 1598 662 1626 658"
          fill="none"
          stroke={meringueTint}
          strokeWidth="4"
          strokeLinecap="round"
          opacity={isNight ? 0.4 : 0.76}
        />

        {/* Sparkling surface water glints around the jetty */}
        {[
          { x: 942, y: 716, r: 2.2, delay: 0.3 },
          { x: 1026, y: 744, r: 2.5, delay: 1.1 },
          { x: 1138, y: 766, r: 2.8, delay: 0.6 },
          { x: 1272, y: 758, r: 2.4, delay: 1.7 },
          { x: 1378, y: 804, r: 2.6, delay: 0.9 },
          { x: 1492, y: 748, r: 2.3, delay: 1.4 },
          { x: 1554, y: 818, r: 2.5, delay: 0.2 },
          { x: 1052, y: 828, r: 2.1, delay: 2.0 },
        ].map((sp, idx) => (
          <path
            key={idx}
            className="atmo-star-twinkle"
            d={`M ${sp.x} ${sp.y - sp.r * 2.4} L ${sp.x + sp.r * 0.65} ${sp.y - sp.r * 0.65} L ${sp.x + sp.r * 2.4} ${sp.y} L ${sp.x + sp.r * 0.65} ${sp.y + sp.r * 0.65} L ${sp.x} ${sp.y + sp.r * 2.4} L ${sp.x - sp.r * 0.65} ${sp.y + sp.r * 0.65} L ${sp.x - sp.r * 2.4} ${sp.y} L ${sp.x - sp.r * 0.65} ${sp.y - sp.r * 0.65} Z`}
            fill={foamSparkleColor}
            style={
              {
                '--star-dur': '3.1s',
                '--star-delay': `${sp.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </g>
    </g>
  );
};
