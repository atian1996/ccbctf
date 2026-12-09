import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Trophy, Users } from 'lucide-react';
import { REGIONS } from '../data/mockLeaderboard';
import { TeamEntry } from '../types/leaderboard';
import { CyberFrame } from './CyberFrame';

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
                  ? 'bg-[#10F278] shadow-[0_0_5px_rgba(16,242,120,0.45)]'
                  : 'bg-[#0C2554]/85'
              }`}
            >
              {filled && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-energy-sweep"
                />
              )}
            </span>
          );
        })}
      </div>
      <span className="font-tech text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 w-[44px] text-right">
        <span className="text-[#4DFFA1]">{solved}</span>
        <span className="text-slate-300/80">/{total}</span>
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
      <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-[#2584FF]/25 bg-gradient-to-r from-[#0A2E70]/75 via-[#072154]/45 to-transparent shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-6 w-6 items-center justify-center bg-[#1E90FF]/20 border border-[#38B6FF]/50 shadow-[0_0_10px_rgba(30,144,255,0.4)]">
            <Users className="h-3.5 w-3.5 text-[#56C2FF]" />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectRegion(regionIndex - 1, -1)}
              aria-label="上一个赛区"
              className="chamfer-octagon flex h-6 w-6 items-center justify-center border border-[#38B6FF]/55 bg-[#051840]/90 text-[#56C2FF] shadow-[0_0_8px_rgba(30,144,255,0.35)] transition-all hover:bg-[#1E90FF]/25 hover:text-white hover:shadow-[0_0_12px_rgba(56,182,255,0.75)] cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <h3 className="px-1 text-sm xl:text-base font-bold tracking-wider text-white drop-shadow-[0_0_8px_rgba(56,182,255,0.45)] whitespace-nowrap">
              {currentRegion.name}
            </h3>

            <button
              type="button"
              onClick={() => handleSelectRegion(regionIndex + 1, 1)}
              aria-label="下一个赛区"
              className="chamfer-octagon flex h-6 w-6 items-center justify-center border border-[#38B6FF]/55 bg-[#051840]/90 text-[#56C2FF] shadow-[0_0_8px_rgba(30,144,255,0.35)] transition-all hover:bg-[#1E90FF]/25 hover:text-white hover:shadow-[0_0_12px_rgba(56,182,255,0.75)] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="font-tech text-[11px] tracking-widest text-[#6BC2FF]/85 uppercase whitespace-nowrap">
            TOP 10
          </span>
        </div>

        <span className="font-tech text-xs text-[#8AD0FF] tabular-nums whitespace-nowrap">
          {regionIndex + 1}/{totalRegions}
        </span>
      </div>

      {/* 顶部悬浮发光赛区切换按钮组 */}
      <div className="px-3 py-2 border-b border-[#2584FF]/20 bg-[#041438]/70 shrink-0">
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
                    ? 'border-[#4BB8FF] bg-gradient-to-b from-[#134B9E]/95 to-[#092C6A]/95 text-white shadow-[0_0_16px_rgba(30,144,255,0.48)]'
                    : 'border-[#2574D8]/35 bg-[#061942]/75 text-slate-300 hover:border-[#4BB8FF]/65 hover:text-white'
                }`}
              >
                <span className="relative z-10">{r.shortName}赛区</span>
                {active && (
                  <>
                    <motion.span
                      layoutId="activeRegionBar"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-1 bottom-0 h-[2.5px] bg-[#56C2FF] shadow-[0_0_10px_#38B6FF]"
                    />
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
      <div className="relative h-[2px] w-full bg-[#071C44] overflow-hidden shrink-0">
        {isAutoScrolling && totalRegions > 1 && (
          <motion.div
            key={`region-${progressKey}-${regionIndex}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: pageIntervalMs / 1000, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-gradient-to-r from-[#38B6FF] via-[#10F278] to-[#FF6A1A]"
          />
        )}
      </div>

      {/* 表头 */}
      <div className="grid grid-cols-[58px_1.35fr_1fr_76px] items-center gap-2 px-3.5 py-2 text-xs font-medium tracking-wider text-[#90C2FF] border-b border-[#2584FF]/20 shrink-0">
        <div className="text-center">排名</div>
        <div>队伍</div>
        <div>解题进度</div>
        <div className="text-right pr-1">得分</div>
      </div>

      {/* 当前赛区TOP10榜单主体（横向滑动转场动画） */}
      <div className="relative flex-1 min-h-0 overflow-hidden px-2 py-1">
        <AnimatePresence mode="wait" custom={slideDirection}>
          <motion.div
            key={`region-board-${currentRegion.id}`}
            custom={slideDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-full grid-rows-10 gap-[3px]"
          >
            {topTeams.map((team, idx) => {
              const rank = idx + 1;
              const isTop1 = rank === 1;
              const isTop2 = rank === 2;
              const isTop3 = rank === 3;

              const rowStyleClass =
                team.recentEvent === 'first_blood'
                  ? 'animate-row-orange border border-[#FF6A1A]/45'
                  : team.recentEvent === 'score'
                  ? 'animate-row-cyan border border-[#38B6FF]/50'
                  : isTop1
                  ? 'bg-gradient-to-r from-[#1E3B75]/80 via-[#0C275C]/70 to-[#061840]/60 border border-[#FF8C32]/40 shadow-[inset_0_0_18px_rgba(255,120,30,0.12)]'
                  : isTop2
                  ? 'bg-gradient-to-r from-[#13479B]/85 via-[#0B2C6B]/70 to-[#061840]/60 border border-[#42B4FF]/55 shadow-[inset_0_0_20px_rgba(45,156,255,0.2)]'
                  : isTop3
                  ? 'bg-gradient-to-r from-[#183872]/80 via-[#0B2457]/68 to-[#061840]/60 border border-[#F59E0B]/35 shadow-[inset_0_0_16px_rgba(245,158,11,0.1)]'
                  : idx % 2 === 0
                  ? 'bg-[#071C47]/55 border border-[#2584FF]/15 hover:bg-[#0D2B66]/65 hover:border-[#38B6FF]/35'
                  : 'bg-[#05153A]/55 border border-[#2584FF]/12 hover:bg-[#0D2B66]/65 hover:border-[#38B6FF]/35';

              return (
                <div
                  key={team.id}
                  className={`grid grid-cols-[58px_1.35fr_1fr_76px] items-center gap-2 px-2 transition-colors ${rowStyleClass}`}
                >
                  {/* 排名：前三名带奖杯徽章 */}
                  <div className="flex items-center justify-center gap-1">
                    {isTop1 ? (
                      <div className="flex items-center gap-1 text-[#FFB020] drop-shadow-[0_0_8px_rgba(255,140,30,0.7)]">
                        <Trophy className="h-3.5 w-3.5 text-[#FFB020]" />
                        <span className="font-display text-sm xl:text-base font-black tabular-nums">
                          01
                        </span>
                      </div>
                    ) : isTop2 ? (
                      <div className="flex items-center gap-1 text-[#BCE5FF] drop-shadow-[0_0_8px_rgba(86,194,255,0.65)]">
                        <Trophy className="h-3.5 w-3.5 text-[#9BE0FF]" />
                        <span className="font-display text-sm xl:text-base font-extrabold tabular-nums text-white">
                          02
                        </span>
                      </div>
                    ) : isTop3 ? (
                      <div className="flex items-center gap-1 text-[#FFB020] drop-shadow-[0_0_6px_rgba(255,176,32,0.5)]">
                        <Trophy className="h-3.5 w-3.5 text-[#FFB020]" />
                        <span className="font-display text-sm xl:text-base font-extrabold tabular-nums">
                          03
                        </span>
                      </div>
                    ) : (
                      <span className="font-display text-xs xl:text-sm font-bold text-slate-200 tabular-nums">
                        {String(rank).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* 战队名称 + 院校 */}
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`truncate text-xs xl:text-sm font-semibold ${
                          isTop1 ? 'text-[#FFD166]' : isTop2 || isTop3 ? 'text-white' : 'text-slate-100'
                        }`}
                      >
                        {team.name}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300/75 truncate leading-tight">
                      {team.school}
                    </div>
                  </div>

                  {/* 动态光影能量进度条 */}
                  <div className="min-w-0">
                    <RegionalEnergyBar solved={team.solved} total={team.totalChallenges} />
                  </div>

                  {/* 得分：第1名亮橙色，其余纯白高亮 */}
                  <div className="text-right pr-1">
                    <span
                      className={`font-display text-sm xl:text-base font-extrabold tabular-nums ${
                        isTop1
                          ? 'text-[#FF6A1A] drop-shadow-[0_0_10px_rgba(255,106,26,0.55)]'
                          : 'text-white'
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
