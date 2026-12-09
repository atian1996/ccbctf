import React, { useEffect, useState } from 'react';
import { CalendarClock, ExternalLink, Gamepad2, Hourglass, ShieldCheck, Users } from 'lucide-react';

export type DashboardViewMode = 'leaderboard' | 'battlefield';

interface HeaderBannerProps {
  remainingSeconds: number;
  totalTeams: number;
  activeView: DashboardViewMode;
  onToggleView: () => void;
}

const formatCountdown = (totalSec: number) => {
  const safeSec = Math.max(0, totalSec);
  const hours = Math.floor(safeSec / 3600);
  const minutes = Math.floor((safeSec % 3600) / 60);
  const seconds = safeSec % 60;
  return [hours, minutes, seconds].map((v) => String(v).padStart(2, '0')).join(':');
};

const formatDateTime = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

const CrenelationOrnament: React.FC<{ mirrored?: boolean; wideOnly?: boolean }> = ({
  mirrored = false,
  wideOnly = false,
}) => (
  <svg
    viewBox="0 0 150 24"
    className={`hidden ${wideOnly ? '2xl:block' : 'xl:block'} h-5 w-24 2xl:w-28 shrink-0 text-[#38B6FF] ${mirrored ? '-scale-x-100' : ''}`}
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
    <rect x="61" y="6" width="3.5" height="3.5" fill="#FF6A1A" fillOpacity="0.9" />
    <rect x="83" y="6" width="3.5" height="3.5" fill="#38B6FF" fillOpacity="0.9" />
    <rect x="105" y="6" width="3.5" height="3.5" fill="#38B6FF" fillOpacity="0.9" />
  </svg>
);

const OctagonIconBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="chamfer-octagon p-[1.5px] bg-gradient-to-br from-[#56C2FF] via-[#1E90FF]/60 to-[#38B6FF] shadow-[0_0_12px_rgba(30,144,255,0.45)] shrink-0">
    <div className="chamfer-octagon flex h-9 w-9 items-center justify-center bg-[radial-gradient(circle,rgba(30,144,255,0.28)_0%,rgba(4,16,44,0.95)_85%)] text-[#56C2FF]">
      {children}
    </div>
  </div>
);

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  remainingSeconds,
  totalTeams,
  activeView,
  onToggleView,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const isBattlefield = activeView === 'battlefield';

  useEffect(() => {
    if (!isBattlefield) return;
    setNow(new Date());
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isBattlefield]);

  return (
    <header className="relative z-20 w-full shrink-0 px-3 pt-1.5 pb-1 lg:px-5">
      <div className="relative mx-auto w-full">
        {/* 全宽钴蓝飞翼式座舱顶部SVG骨架框 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1920 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <defs>
            <linearGradient id="cockpitFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#08245C" stopOpacity={isBattlefield ? '0.96' : '0.9'} />
              <stop offset="100%" stopColor="#03102D" stopOpacity={isBattlefield ? '0.94' : '0.78'} />
            </linearGradient>
            <linearGradient id="cockpitEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E90FF" stopOpacity="0.5" />
              <stop offset="28%" stopColor="#38B6FF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#80D4FF" stopOpacity="1" />
              <stop offset="72%" stopColor="#38B6FF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1E90FF" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          <polygon
            points="0,0 1920,0 1920,58 1898,74 1420,74 1378,94 542,94 500,74 22,74 0,58"
            fill="url(#cockpitFill)"
          />

          <line x1="0" y1="1" x2="1920" y2="1" stroke="#38B6FF" strokeOpacity="0.35" strokeWidth="1" />

          <polyline
            points="0,58 22,74 500,74 542,94 1378,94 1420,74 1898,74 1920,58"
            fill="none"
            stroke="url(#cockpitEdge)"
            strokeWidth="1.8"
          />

          <polyline
            points="515,74 548,90 610,90"
            fill="none"
            stroke="#38B6FF"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <polyline
            points="1405,74 1372,90 1310,90"
            fill="none"
            stroke="#38B6FF"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />

          <g stroke="#38B6FF" strokeWidth="1.4" strokeOpacity="0.65">
            <line x1="472" y1="64" x2="484" y2="74" />
            <line x1="482" y1="64" x2="494" y2="74" />
            <line x1="492" y1="64" x2="504" y2="74" />
            <line x1="1448" y1="64" x2="1436" y2="74" />
            <line x1="1438" y1="64" x2="1426" y2="74" />
            <line x1="1428" y1="64" x2="1416" y2="74" />
          </g>
        </svg>

        {/* 三栏自适应内容区 */}
        <div
          className={`relative grid grid-cols-1 gap-2 px-3 py-2 ${
            isBattlefield ? 'lg:grid-cols-[28%_44%_28%]' : 'lg:grid-cols-[27%_46%_27%]'
          } lg:items-center lg:gap-0 lg:px-5 lg:py-2.5`}
        >
          {/* 左侧：比赛状态 + 参赛队伍（态势视图额外展示比赛模式） */}
          <div className="order-2 lg:order-1 flex flex-wrap items-center justify-between lg:justify-start gap-2.5 xl:gap-3.5 lg:pr-4">
            <div className="flex items-center gap-2.5">
              <OctagonIconBox>
                <ShieldCheck className="h-4 w-4 text-[#56C2FF]" />
              </OctagonIconBox>
              <div className="leading-tight">
                <div className="text-[11px] text-slate-300/80">
                  {isBattlefield ? '比赛进行' : '比赛状态'}
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#10F278] tracking-wide whitespace-nowrap">
                  进行中
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-7 w-[1px] bg-[#38B6FF]/25" aria-hidden="true" />

            <div className="flex items-center gap-2.5">
              <OctagonIconBox>
                <Users className="h-4 w-4 text-[#56C2FF]" />
              </OctagonIconBox>
              <div className="leading-tight">
                <div className="text-[11px] text-slate-300/80">参赛队伍</div>
                <div className="mt-0.5 font-display text-sm font-bold text-white tabular-nums whitespace-nowrap">
                  {totalTeams}
                </div>
              </div>
            </div>

            {isBattlefield && (
              <>
                <div className="hidden 2xl:block h-7 w-[1px] bg-[#38B6FF]/25" aria-hidden="true" />
                <div className="hidden 2xl:flex items-center gap-2.5">
                  <OctagonIconBox>
                    <Gamepad2 className="h-4 w-4 text-[#56C2FF]" />
                  </OctagonIconBox>
                  <div className="leading-tight">
                    <div className="text-[11px] text-slate-300/80">比赛模式</div>
                    <div className="mt-0.5 font-display text-sm font-bold text-white whitespace-nowrap">
                      Jeopardy
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 中央：双行等大等色赛事标题 + 城墙垛口装饰 */}
          <div className="order-1 lg:order-2 flex flex-col items-center justify-center text-center py-0.5 lg:px-2">
            <h1 className="title-glow-white text-balance text-sm sm:text-base md:text-lg xl:text-[19px] font-bold tracking-[0.06em] text-white leading-snug">
              第二十届全国大学生信息安全竞赛(创新实践能力赛)
            </h1>

            <div className="mt-1 flex items-center justify-center gap-2.5">
              <CrenelationOrnament wideOnly={isBattlefield} />
              <h2 className="title-glow-white text-balance text-sm sm:text-base md:text-lg xl:text-[19px] font-bold tracking-[0.06em] text-white leading-snug">
                暨第四届“长城杯”网数智安全大赛(防护赛)
              </h2>
              <CrenelationOrnament mirrored wideOnly={isBattlefield} />
            </div>
          </div>

          {/* 右侧：赛事倒计时（态势视图额外展示当前时间）+ 右上角正方形视图切换按钮 */}
          <div className="order-3 flex items-center justify-end gap-2.5 xl:gap-3.5 lg:pl-4">
            <div className="flex items-center gap-2.5">
              <OctagonIconBox>
                <Hourglass className="h-4 w-4 text-[#56C2FF]" />
              </OctagonIconBox>
              <div className="leading-tight">
                <div className="text-[11px] text-slate-300/80">
                  {isBattlefield ? '比赛倒计时' : '赛事倒计时'}
                </div>
                <div className="mt-0.5 font-display text-lg xl:text-xl font-extrabold tracking-widest text-[#FF3D2E] tabular-nums drop-shadow-[0_0_12px_rgba(255,61,46,0.5)]">
                  {formatCountdown(remainingSeconds)}
                </div>
              </div>
            </div>

            {isBattlefield && (
              <>
                <div className="hidden 2xl:block h-7 w-[1px] bg-[#38B6FF]/25" aria-hidden="true" />
                <div className="hidden 2xl:flex items-center gap-2.5">
                  <OctagonIconBox>
                    <CalendarClock className="h-4 w-4 text-[#56C2FF]" />
                  </OctagonIconBox>
                  <div className="leading-tight">
                    <div className="text-[11px] text-slate-300/80">当前时间</div>
                    <div className="mt-0.5 font-tech text-xs font-semibold text-white tabular-nums whitespace-nowrap">
                      {formatDateTime(now)}
                    </div>
                  </div>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={onToggleView}
              title={isBattlefield ? '切换回排行榜界面' : '切换为全景态势视图'}
              aria-label={isBattlefield ? '切换回排行榜界面' : '切换为全景态势视图'}
              className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#38B6FF]/85 bg-[#072052]/85 text-[#80D4FF] shadow-[0_0_12px_rgba(56,182,255,0.45)] transition-all hover:border-[#A6E3FF] hover:bg-[#0C317A] hover:text-white hover:shadow-[0_0_18px_rgba(56,182,255,0.8)] active:scale-95 cursor-pointer"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

