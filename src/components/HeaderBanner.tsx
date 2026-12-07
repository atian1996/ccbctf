import React from 'react';
import { Hourglass, ShieldCheck, Users } from 'lucide-react';

interface HeaderBannerProps {
  remainingSeconds: number;
  totalTeams: number;
}

const formatCountdown = (totalSec: number) => {
  const safeSec = Math.max(0, totalSec);
  const hours = Math.floor(safeSec / 3600);
  const minutes = Math.floor((safeSec % 3600) / 60);
  const seconds = safeSec % 60;
  return [hours, minutes, seconds].map((v) => String(v).padStart(2, '0')).join(':');
};

const CrenelationOrnament: React.FC<{ mirrored?: boolean }> = ({ mirrored = false }) => (
  <svg
    viewBox="0 0 150 24"
    className={`hidden xl:block h-5 w-28 shrink-0 text-[#00E5FF] ${mirrored ? '-scale-x-100' : ''}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M2 18 H34 L42 11 H58 V3 H68 V11 H80 V3 H90 V11 H102 V3 H112 V11 H132 L148 18"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeOpacity="0.85"
    />
    <path d="M16 22 H138" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
    <rect x="61" y="6" width="3.5" height="3.5" fill="#FF5C00" fillOpacity="0.9" />
    <rect x="83" y="6" width="3.5" height="3.5" fill="#00E5FF" fillOpacity="0.9" />
    <rect x="105" y="6" width="3.5" height="3.5" fill="#00E5FF" fillOpacity="0.9" />
  </svg>
);

const OctagonIconBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="chamfer-octagon p-[1px] bg-gradient-to-br from-[#00E5FF]/80 via-[#00E5FF]/35 to-[#00E5FF]/70 shrink-0">
    <div className="chamfer-octagon flex h-9 w-9 items-center justify-center bg-[#061836]/90 text-[#00E5FF]">
      {children}
    </div>
  </div>
);

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  remainingSeconds,
  totalTeams,
}) => {
  return (
    <header className="relative z-10 w-full shrink-0 px-3 pt-1.5 pb-1 lg:px-5">
      <div className="relative mx-auto w-full">
        {/* 全宽飞翼式座舱顶部SVG骨架框（复刻参考图顶部HUD结构） */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1920 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <defs>
            <linearGradient id="cockpitFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#081C3E" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#040D1E" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="cockpitEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.45" />
              <stop offset="28%" stopColor="#00E5FF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#7CEEFF" stopOpacity="1" />
              <stop offset="72%" stopColor="#00E5FF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* 背景填充 */}
          <polygon
            points="0,0 1920,0 1920,58 1898,74 1420,74 1378,94 542,94 500,74 22,74 0,58"
            fill="url(#cockpitFill)"
          />

          {/* 顶部微光边线 */}
          <line x1="0" y1="1" x2="1920" y2="1" stroke="#00E5FF" strokeOpacity="0.35" strokeWidth="1" />

          {/* 飞翼主轮廓折线 */}
          <polyline
            points="0,58 22,74 500,74 542,94 1378,94 1420,74 1898,74 1920,58"
            fill="none"
            stroke="url(#cockpitEdge)"
            strokeWidth="1.8"
          />

          {/* 中央折翼平行辅助线与斜线纹 */}
          <polyline
            points="515,74 548,90 610,90"
            fill="none"
            stroke="#00E5FF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <polyline
            points="1405,74 1372,90 1310,90"
            fill="none"
            stroke="#00E5FF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          {/* 左右斜向科技刻度线 */}
          <g stroke="#00E5FF" strokeWidth="1.4" strokeOpacity="0.65">
            <line x1="472" y1="64" x2="484" y2="74" />
            <line x1="482" y1="64" x2="494" y2="74" />
            <line x1="492" y1="64" x2="504" y2="74" />
            <line x1="1448" y1="64" x2="1436" y2="74" />
            <line x1="1438" y1="64" x2="1426" y2="74" />
            <line x1="1428" y1="64" x2="1416" y2="74" />
          </g>
        </svg>

        {/* 三栏自适应内容区 */}
        <div className="relative grid grid-cols-1 gap-2 px-3 py-2 lg:grid-cols-[27%_46%_27%] lg:items-center lg:gap-0 lg:px-5 lg:py-2.5">
          {/* 左侧：比赛状态 + 参赛队伍 */}
          <div className="order-2 lg:order-1 flex flex-wrap items-center justify-between lg:justify-start gap-2.5 xl:gap-3.5 lg:pr-4">
            {/* 比赛状态 */}
            <div className="flex items-center gap-2.5">
              <OctagonIconBox>
                <ShieldCheck className="h-4 w-4 text-[#00E5FF]" />
              </OctagonIconBox>
              <div className="leading-tight">
                <div className="text-[11px] text-slate-400">比赛状态</div>
                <div className="mt-0.5 text-sm font-bold text-[#00FF88] tracking-wide whitespace-nowrap">
                  激战中
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-7 w-[1px] bg-[#00E5FF]/20" aria-hidden="true" />

            {/* 参赛队伍 */}
            <div className="flex items-center gap-2.5">
              <OctagonIconBox>
                <Users className="h-4 w-4 text-[#00E5FF]" />
              </OctagonIconBox>
              <div className="leading-tight">
                <div className="text-[11px] text-slate-400">参赛队伍</div>
                <div className="mt-0.5 font-display text-sm font-bold text-white tabular-nums whitespace-nowrap">
                  {totalTeams}
                </div>
              </div>
            </div>
          </div>

          {/* 中央：双行等大等色赛事标题 + 城墙垛口装饰 */}
          <div className="order-1 lg:order-2 flex flex-col items-center justify-center text-center py-0.5 lg:px-2">
            <h1 className="title-glow-white text-balance text-sm sm:text-base md:text-lg xl:text-[19px] font-bold tracking-[0.06em] text-white leading-snug">
              第二十届全国大学生信息安全竞赛(创新实践能力赛)
            </h1>

            <div className="mt-1 flex items-center justify-center gap-2.5">
              <CrenelationOrnament />
              <h2 className="title-glow-white text-balance text-sm sm:text-base md:text-lg xl:text-[19px] font-bold tracking-[0.06em] text-white leading-snug">
                暨第四届“长城杯”网数智安全大赛(防护赛)
              </h2>
              <CrenelationOrnament mirrored />
            </div>
          </div>

          {/* 右侧：赛事倒计时 */}
          <div className="order-3 flex items-center justify-end gap-3 lg:pl-4">
            <div className="flex items-center gap-3">
              <OctagonIconBox>
                <Hourglass className="h-4 w-4 text-[#00E5FF]" />
              </OctagonIconBox>
              <div className="leading-tight">
                <div className="text-[11px] text-slate-400">赛事倒计时</div>
                <div className="mt-0.5 font-display text-lg xl:text-2xl font-extrabold tracking-widest text-[#FF4D2E] tabular-nums drop-shadow-[0_0_10px_rgba(255,77,46,0.45)]">
                  {formatCountdown(remainingSeconds)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
