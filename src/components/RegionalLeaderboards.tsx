import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Flame, Trophy, Zap } from 'lucide-react';
import { REGIONS } from '../data/mockLeaderboard';
import { TeamEntry } from '../types/leaderboard';
import { CyberFrame, PanelTitleGlyph } from './CyberFrame';

interface RegionalLeaderboardsProps {
  teams: TeamEntry[];
  isAutoScrolling: boolean;
  pageIntervalMs?: number;
}

const REGION_TOP_COUNT = 10;
const PROGRESS_SEGMENTS = 10;

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 40,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -40,
  }),
};

const BeaconTowerIcon: React.FC = () => (
  <svg
    viewBox="0 0 22 22"
    className="h-4 w-4 shrink-0"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4 19L6 8H16L18 19H4Z"
      stroke="#00E5FF"
      strokeWidth="1.5"
      fill="rgba(0,229,255,0.12)"
    />
    <path d="M5 8V5H8V8H10V5H12V8H14V5H17V8" stroke="#00E5FF" strokeWidth="1.3" />
    <rect x="9.5" y="12" width="3" height="7" fill="#FF5C00" />
    <path d="M11 1.5L12.5 3.5H9.5L11 1.5Z" fill="#FF5C00" />
  </svg>
);

const RegionalEnergyBar: React.FC<{ solved: number; total: number }> = ({ solved, total }) => {
  const filledSegments =
    total > 0 ? Math.min(PROGRESS_SEGMENTS, Math.round((solved / total) * PROGRESS_SEGMENTS)) : 0;

  return (
    <div className="flex items-center gap-2 w-full">
      <div
        className="relative flex flex-1 items-center gap-[2.5px] h-2.5 overflow-hidden"
        role="progressbar"
        aria-valuenow={solved}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        {Array.from({ length: PROGRESS_SEGMENTS }).map((_, i) => {
          const filled = i < filledSegments;
          return (
            <span
              key={i}
              className={`relative h-full flex-1 -skew-x-[18deg] transition-colors duration-300 overflow-hidden ${
                filled
                  ? 'bg-[#00FF66] shadow-[0_0_5px_rgba(0,255,102,0.45)]'
                  : 'bg-[#102646]/85'
              }`}
            >
              {filled && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-energy-sweep"
                />
              )}
            </span>
          );
        })}
      </div>
      <span className="font-tech text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 w-[44px] text-right">
        <span className="text-[#00FF66]">{solved}</span>
        <span className="text-slate-400">/{total}</span>
      </span>
    </div>
  );
};

export const RegionalLeaderboards: React.FC<RegionalLeaderboardsProps> = ({
  teams,
  isAutoScrolling,
  pageIntervalMs = 10000,
}) => {
  const [regionIndex, setRegionIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [progressKey, setProgressKey] = useState(0);

  const teamsByRegion = useMemo(() => {
    const map: Record<string, TeamEntry[]> = {};
    for (const r of REGIONS) map[r.id] = [];
    for (const t of teams) {
      if (map[t.region]) map[t.region].push(t);
    }
    for (const r of REGIONS) {
      map[r.id].sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.solved !== a.solved) return b.solved - a.solved;
        return a.lastSolveTime.localeCompare(b.lastSolveTime);
      });
    }
    return map;
  }, [teams]);

  const totalRegions = REGIONS.length;

  useEffect(() => {
    if (!isAutoScrolling || totalRegions <= 1) return;

    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setRegionIndex((prev) => (prev + 1) % totalRegions);
      setProgressKey((k) => k + 1);
    }, pageIntervalMs);

    return () => window.clearInterval(timer);
  }, [isAutoScrolling, totalRegions, pageIntervalMs]);

  const handleSelectRegion = (nextIndex: number, dir?: 1 | -1) => {
    const normalized = ((nextIndex % totalRegions) + totalRegions) % totalRegions;
    if (dir) {
      setSlideDirection(dir);
    } else {
      setSlideDirection(normalized >= regionIndex ? 1 : -1);
    }
    setRegionIndex(normalized);
    setProgressKey((k) => k + 1);
  };

  const currentRegion = REGIONS[regionIndex];
  const topTeams = (teamsByRegion[currentRegion.id] || []).slice(0, REGION_TOP_COUNT);

  return (
    <CyberFrame className="h-full min-h-0" contentClassName="overflow-hidden">
      {/* 顶部标题栏：带光效的 < 赛区名 > 切换器 */}
      <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-[#00E5FF]/20 bg-gradient-to-r from-[#0A254D]/75 via-[#071836]/45 to-transparent shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <PanelTitleGlyph />
          <BeaconTowerIcon />

          {/* 带光效的 < 当前赛区 > 切换标题 */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectRegion(regionIndex - 1, -1)}
              aria-label="上一个赛区"
              className="chamfer-octagon flex h-6 w-6 items-center justify-center border border-[#00E5FF]/55 bg-[#061836]/90 text-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.35)] transition-all hover:bg-[#00E5FF]/20 hover:text-white hover:shadow-[0_0_12px_rgba(0,229,255,0.75)] cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <h3 className="px-1 text-sm xl:text-base font-bold tracking-wider text-white drop-shadow-[0_0_8px_rgba(0,229,255,0.45)] whitespace-nowrap">
              {currentRegion.name}
            </h3>

            <button
              type="button"
              onClick={() => handleSelectRegion(regionIndex + 1, 1)}
              aria-label="下一个赛区"
              className="chamfer-octagon flex h-6 w-6 items-center justify-center border border-[#00E5FF]/55 bg-[#061836]/90 text-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.35)] transition-all hover:bg-[#00E5FF]/20 hover:text-white hover:shadow-[0_0_12px_rgba(0,229,255,0.75)] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="font-tech text-[11px] tracking-widest text-[#00E5FF]/80 uppercase whitespace-nowrap">
            TOP 10
          </span>
        </div>

        <span className="font-tech text-xs text-[#7CEEFF]/85 tabular-nums whitespace-nowrap">
          {regionIndex + 1}/{totalRegions}
        </span>
      </div>

      {/* 顶部悬浮发光赛区切换按钮组（大字号醒目呈现 + 底部光条扫过动效） */}
      <div className="px-3 py-2 border-b border-[#00E5FF]/15 bg-[#051126]/65 shrink-0">
        <div className="grid grid-cols-5 gap-1.5">
          {REGIONS.map((r, idx) => {
            const active = idx === regionIndex;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRegion(idx)}
                className={`relative chamfer-octagon overflow-hidden py-1.5 px-2 text-xs xl:text-[13px] font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap border ${
                  active
                    ? 'border-[#00E5FF] bg-gradient-to-b from-[#0D3366]/90 to-[#061B3B]/95 text-white shadow-[0_0_14px_rgba(0,229,255,0.4)]'
                    : 'border-[#00E5FF]/25 bg-[#06152D]/75 text-slate-300 hover:border-[#00E5FF]/60 hover:text-white'
                }`}
              >
                <span className="relative z-10">{r.shortName}赛区</span>
                {active && (
                  <>
                    {/* 底部常亮高亮光条 */}
                    <motion.span
                      layoutId="activeRegionBar"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-1 bottom-0 h-[2.5px] bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]"
                    />
                    {/* 底部光条扫过动效 */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-1/2 bg-gradient-to-r from-transparent via-white to-transparent animate-tab-sweep"
                    />
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 与总榜同步的10秒轮播进度倒计时细线 */}
      <div className="relative h-[2px] w-full bg-[#091B38] overflow-hidden shrink-0">
        {isAutoScrolling && totalRegions > 1 && (
          <motion.div
            key={`region-${progressKey}-${regionIndex}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: pageIntervalMs / 1000, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-gradient-to-r from-[#00E5FF] via-[#00FF66] to-[#FF5C00]"
          />
        )}
      </div>

      {/* 表头 */}
      <div className="grid grid-cols-[54px_1.35fr_1fr_76px] items-center gap-2 px-3.5 py-2 text-xs font-medium tracking-wider text-slate-400 border-b border-[#00E5FF]/15 shrink-0">
        <div className="text-center">排名</div>
        <div>队伍</div>
        <div>解题进度</div>
        <div className="text-right pr-1">得分</div>
      </div>

      {/* 当前赛区TOP10榜单主体（横向滑动转场动画） */}
      <div className="relative flex-1 min-h-0 overflow-hidden px-2">
        <AnimatePresence mode="wait" custom={slideDirection}>
          <motion.div
            key={`region-board-${currentRegion.id}`}
            custom={slideDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-full grid-rows-10"
          >
            {topTeams.map((team, idx) => {
              const rank = idx + 1;
              const isTop1 = rank === 1;
              const isTop3 = rank <= 3;
              const rowFlashClass =
                team.recentEvent === 'first_blood'
                  ? 'animate-row-orange'
                  : team.recentEvent === 'score'
                  ? 'animate-row-cyan'
                  : isTop1
                  ? 'bg-gradient-to-r from-[#FF5C00]/12 via-[#0A2042]/45 to-transparent'
                  : 'hover:bg-[#0B2347]/45';

              return (
                <div
                  key={team.id}
                  className={`grid grid-cols-[54px_1.35fr_1fr_76px] items-center gap-2 px-2 border-b border-[#00E5FF]/10 last:border-b-0 transition-colors ${rowFlashClass}`}
                >
                  {/* 排名 */}
                  <div className="flex items-center justify-center gap-1">
                    {isTop1 ? (
                      <div className="flex items-center gap-0.5 text-[#FF5C00] drop-shadow-[0_0_8px_rgba(255,92,0,0.75)]">
                        <Flame className="h-3.5 w-3.5 fill-[#FF5C00] text-[#FFD166]" />
                        <span className="font-display text-sm xl:text-base font-black tabular-nums">
                          01
                        </span>
                      </div>
                    ) : isTop3 ? (
                      <div className="flex items-center gap-0.5 text-[#FFD166]">
                        <Trophy className="h-3 w-3 text-[#FFD166]" />
                        <span className="font-display text-sm font-extrabold tabular-nums">
                          {String(rank).padStart(2, '0')}
                        </span>
                      </div>
                    ) : (
                      <span className="font-display text-xs xl:text-sm font-bold text-slate-300 tabular-nums">
                        {String(rank).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* 战队名称 + 院校 */}
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`truncate text-xs xl:text-sm font-semibold ${
                          isTop1 ? 'text-[#FFD166]' : isTop3 ? 'text-white' : 'text-slate-100'
                        }`}
                      >
                        {team.name}
                      </span>
                      {team.recentEvent === 'first_blood' && (
                        <Flame className="h-3 w-3 shrink-0 fill-[#FF5C00] text-[#FF5C00]" />
                      )}
                      {team.recentEvent === 'score' && (
                        <Zap className="h-3 w-3 shrink-0 text-[#00E5FF]" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate leading-tight">
                      {team.school}
                    </div>
                  </div>

                  {/* 动态光影能量进度条 */}
                  <div className="min-w-0">
                    <RegionalEnergyBar solved={team.solved} total={team.totalChallenges} />
                  </div>

                  {/* 得分 */}
                  <div className="text-right pr-1">
                    <span
                      className={`font-display text-sm xl:text-base font-extrabold tabular-nums ${
                        isTop1
                          ? 'text-[#FF5C00] drop-shadow-[0_0_8px_rgba(255,92,0,0.6)]'
                          : isTop3
                          ? 'text-[#FFD166]'
                          : 'text-[#E6F4FF]'
                      }`}
                    >
                      {team.score.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </CyberFrame>
  );
};
