import React from 'react';

export const GreatWallBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#020A1E]"
    >
      {/* 科技感蓝色电路网格图案背景图片 */}
      <img
        src="/src/assets/images/tech_blue_backdrop_1796809461392.jpg"
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-bottom opacity-85"
      />

      {/* 对比度遮罩：顶部更深沉以衬托双行标题，底部保留发光科技蓝数据流纹理 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020A1F]/88 via-[#041438]/62 to-[#031233]/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_95%,rgba(26,140,255,0.28)_0%,rgba(4,18,48,0.12)_48%,rgba(2,10,30,0.55)_100%)]" />

      {/* 极淡全息长城轮廓暗纹，保留赛事主题辨识度 */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-20 960 L160 890 L380 865 L590 795 L810 825 L1030 745 L1260 785 L1480 725 L1700 775 L1940 710"
          fill="none"
          stroke="#5CC8FF"
          strokeWidth="2"
        />
        <path
          d="M160 890 V876 H186 V890 H212 V874 H238 V888 H264 V871 H290 V885 H316 V868 H342 V882 H368 V865
             M590 795 V780 H618 V797 H646 V782 H674 V800 H702 V785 H730 V804 H758 V789 H786 V810
             M1030 745 V729 H1060 V748 H1090 V733 H1120 V753 H1150 V738 H1180 V758 H1210 V744 H1240 V766
             M1480 725 V709 H1510 V729 H1540 V714 H1570 V734 H1600 V719 H1630 V740 H1660 V726"
          fill="none"
          stroke="#5CC8FF"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};
