import React from 'react';

export const GreatWallBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 深邃星空蓝渐变基底与全景辉光 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(0,180,255,0.16)_0%,rgba(8,24,52,0.52)_46%,rgba(3,9,22,0.98)_100%)]" />
      <div className="cyber-grid-bg absolute inset-0 opacity-65" />

      {/* 星空微粒层 */}
      <svg className="absolute inset-0 h-full w-full opacity-45" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8%" cy="14%" r="1.2" fill="#7CEEFF" opacity="0.65" />
        <circle cx="19%" cy="9%" r="1" fill="#E6F4FF" opacity="0.5" />
        <circle cx="31%" cy="22%" r="1.4" fill="#00E5FF" opacity="0.55" />
        <circle cx="67%" cy="12%" r="1.3" fill="#00E5FF" opacity="0.6" />
        <circle cx="82%" cy="19%" r="1.1" fill="#E6F4FF" opacity="0.55" />
        <circle cx="91%" cy="8%" r="1.5" fill="#7CEEFF" opacity="0.7" />
        <circle cx="14%" cy="38%" r="1" fill="#00E5FF" opacity="0.45" />
        <circle cx="88%" cy="42%" r="1.2" fill="#00E5FF" opacity="0.45" />
      </svg>

      {/* 全息线框版万里长城与赛博烽火台底纹 */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full opacity-[0.15]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wallLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.15" />
            <stop offset="25%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#6EF3FF" stopOpacity="1" />
            <stop offset="75%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="wallFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#030916" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beaconBeam" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#FF5C00" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#00E5FF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 远景连绵山脊线框 */}
        <path
          d="M0 780 L190 710 L360 745 L560 650 L780 715 L990 610 L1220 685 L1460 620 L1690 695 L1920 635"
          fill="none"
          stroke="#00E5FF"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.55"
        />
        <path
          d="M0 845 L240 770 L450 815 L690 720 L920 790 L1180 710 L1410 775 L1660 715 L1920 765"
          fill="none"
          stroke="#00E5FF"
          strokeWidth="1"
          opacity="0.35"
        />

        {/* 主体全息长城墙体走势 */}
        <path
          d="M-20 960 L160 890 L380 865 L590 795 L810 825 L1030 745 L1260 785 L1480 725 L1700 775 L1940 710 L1940 1080 L-20 1080 Z"
          fill="url(#wallFillGrad)"
        />
        <path
          d="M-20 960 L160 890 L380 865 L590 795 L810 825 L1030 745 L1260 785 L1480 725 L1700 775 L1940 710"
          fill="none"
          stroke="url(#wallLineGrad)"
          strokeWidth="2.4"
        />
        <path
          d="M-20 990 L160 920 L380 895 L590 825 L810 855 L1030 775 L1260 815 L1480 755 L1700 805 L1940 740"
          fill="none"
          stroke="url(#wallLineGrad)"
          strokeWidth="1.3"
          opacity="0.7"
        />

        {/* 城墙垛口线框序列 */}
        <path
          d="M160 890 V876 H186 V890 H212 V874 H238 V888 H264 V871 H290 V885 H316 V868 H342 V882 H368 V865
             M590 795 V780 H618 V797 H646 V782 H674 V800 H702 V785 H730 V804 H758 V789 H786 V810
             M1030 745 V729 H1060 V748 H1090 V733 H1120 V753 H1150 V738 H1180 V758 H1210 V744 H1240 V766
             M1480 725 V709 H1510 V729 H1540 V714 H1570 V734 H1600 V719 H1630 V740 H1660 V726"
          fill="none"
          stroke="#00E5FF"
          strokeWidth="1.6"
        />

        {/* 左侧赛博烽火台 1 */}
        <g transform="translate(345, 795)">
          <polygon points="0,70 12,0 78,0 90,70" fill="rgba(0,229,255,0.08)" stroke="#00E5FF" strokeWidth="1.8" />
          <path d="M6,0 V-14 H20 V0 H34 V-14 H48 V0 H62 V-14 H76 V0 H84" fill="none" stroke="#00E5FF" strokeWidth="1.6" />
          <line x1="18" y1="22" x2="72" y2="22" stroke="#00E5FF" strokeWidth="1" opacity="0.6" />
          <line x1="14" y1="45" x2="76" y2="45" stroke="#00E5FF" strokeWidth="1" opacity="0.6" />
          <rect x="37" y="28" width="16" height="24" fill="none" stroke="#FF5C00" strokeWidth="1.3" opacity="0.85" />
          <polygon points="35,-14 55,-14 68,-260 22,-260" fill="url(#beaconBeam)" />
        </g>

        {/* 中央主赛博烽火台 2 */}
        <g transform="translate(975, 665)">
          <polygon points="0,85 16,0 104,0 120,85" fill="rgba(0,229,255,0.1)" stroke="#00E5FF" strokeWidth="2.2" />
          <path d="M8,0 V-16 H26 V0 H44 V-16 H62 V0 H80 V-16 H98 V0 H112" fill="none" stroke="#00E5FF" strokeWidth="1.8" />
          <line x1="22" y1="26" x2="98" y2="26" stroke="#00E5FF" strokeWidth="1.2" opacity="0.7" />
          <line x1="16" y1="54" x2="104" y2="54" stroke="#00E5FF" strokeWidth="1.2" opacity="0.7" />
          <rect x="49" y="34" width="22" height="30" fill="rgba(255,92,0,0.15)" stroke="#FF5C00" strokeWidth="1.5" />
          <polygon points="48,-16 72,-16 95,-360 25,-360" fill="url(#beaconBeam)" />
        </g>

        {/* 右侧赛博烽火台 3 */}
        <g transform="translate(1435, 650)">
          <polygon points="0,78 14,0 86,0 100,78" fill="rgba(0,229,255,0.08)" stroke="#00E5FF" strokeWidth="1.8" />
          <path d="M8,0 V-14 H22 V0 H38 V-14 H54 V0 H70 V-14 H86 V0 H92" fill="none" stroke="#00E5FF" strokeWidth="1.6" />
          <line x1="20" y1="24" x2="80" y2="24" stroke="#00E5FF" strokeWidth="1" opacity="0.6" />
          <line x1="15" y1="49" x2="85" y2="49" stroke="#00E5FF" strokeWidth="1" opacity="0.6" />
          <rect x="42" y="31" width="16" height="24" fill="none" stroke="#00E5FF" strokeWidth="1.3" opacity="0.85" />
          <polygon points="40,-14 60,-14 75,-280 25,-280" fill="url(#beaconBeam)" />
        </g>

        {/* 透视地面经纬线 */}
        <g stroke="#00E5FF" strokeWidth="0.8" opacity="0.35">
          <line x1="960" y1="745" x2="120" y2="1080" />
          <line x1="960" y1="745" x2="480" y2="1080" />
          <line x1="960" y1="745" x2="800" y2="1080" />
          <line x1="960" y1="745" x2="1120" y2="1080" />
          <line x1="960" y1="745" x2="1440" y2="1080" />
          <line x1="960" y1="745" x2="1800" y2="1080" />
        </g>
      </svg>
    </div>
  );
};
