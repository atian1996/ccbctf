import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BarChart3, ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { REGION_MAP } from '../data/mockLeaderboard';
import { TeamEntry } from '../types/leaderboard';
import { CyberFrame } from './CyberFrame';

interface TotalLeaderboardProps {
  teams: TeamEntry[];
  isAutoScrolling: boolean;
  pageIntervalMs?: number;
}

const PAGE_SIZE = 10;
const TOP_LIMIT = 100;
const PROGRESS_SEGMENTS = 16;

const EnergyProgressBar: React.FC<{ solved: number; total: number }> = ({ solved, total }) => {
  const ratio = total > 0 ? Math.round((solved / total) * 100) : 0;
  const filledSegments =
    total > 0 ? Math.min(PROGRESS_SEGMENTS, Math.round((solved / total) * PROGRESS_SEGMENTS)) : 0;

  return (
    <div className="flex items-center gap-2.5 w-full">
      <div
        className="relative flex flex-1 items-center gap-[3px] h-3 px-1 overflow-hidden"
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
              className={`relative h-full flex-1 -skew-x-[20deg] transition-colors duration-300 overflow-hidden ${
                filled
                  ? 'bg-[#10F278] shadow-[0_0_6px_rgba(16,242,120,0.45)]'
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
      <div className="font-tech text-xs xl:text-[13px] font-semibold tabular-nums whitespace-nowrap shrink-0 w-[88px] text-right">
        <span className="text-[#4DFFA1]">{solved}</span>
        <span className="text-slate-300/80">/{total}</span>
        <span className="ml-1 text-[10px] text-slate-300/75 hidden xl:inline">({ratio}%)</span>
      </div>
    </div>
  );
};

export const TotalLeaderboard: React.FC<TotalLeaderboardProps> = ({
  teams,
  isAutoScrolling,
  pageIntervalMs = 10000,
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  const topHundredTeams = useMemo(() => {
    return [...teams]
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.solved !== a.solved) return b.solved - a.solved;
        return a.lastSolveTime.localeCompare(b.lastSolveTime);
      })
      .slice(0, TOP_LIMIT);
  }, [teams]);

  const rankLookup = useMemo(() => {
    const map = new Map<string, number>();
    topHundredTeams.forEach((team, idx) => map.set(team.id, idx + 1));
    return map;
  }, [topHundredTeams]);

  const totalPages = Math.max(1, Math.ceil(topHundredTeams.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage >= totalPages) {
      setCurrentPage(0);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (!isAutoScrolling || totalPages <= 1) return;

    const timer = window.setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages);
      setProgressKey((k) => k + 1);
    }, pageIntervalMs);

    return () => window.clearInterval(timer);
  }, [isAutoScrolling, totalPages, pageIntervalMs]);

  const handleManualPage = (nextPage: number) => {
    const normalized = ((nextPage % totalPages) + totalPages) % totalPages;
    setCurrentPage(normalized);
    setProgressKey((k) => k + 1);
  };

  const pageTeams = topHundredTeams.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  return (
    <CyberFrame className="h-full min-h-0" contentClassName="overflow-hidden">
      {/* 参考图风格顶部渐变标题栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#2584FF]/25 bg-gradient-to-r from-[#0A2E70]/75 via-[#072154]/45 to-transparent shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-6 w-6 items-center justify-center bg-[#1E90FF]/20 border border-[#38B6FF]/50 shadow-[0_0_10px_rgba(30,144,255,0.4)]">
            <BarChart3 className="h-3.5 w-3.5 text-[#56C2FF]" />
          </div>
          <h3 className="text-sm xl:text-base font-bold tracking-wider text-white whitespace-nowrap">
            总排行榜
          </h3>
          <span className="font-tech text-[11px] tracking-widest text-[#6BC2FF]/85 uppercase whitespace-nowrap">
            Overall Ranking · TOP {TOP_LIMIT}
          </span>
        </div>

        {/* 手动翻页控件 */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 border border-[#2D93FF]/40 bg-[#051840]/90 px-1.5 py-0.5 shadow-[inset_0_0_10px_rgba(30,144,255,0.18)]">
            <button
              type="button"
              onClick={() => handleManualPage(currentPage - 1)}
              aria-label="上一页"
              className="p-0.5 text-[#56C2FF] hover:text-white cursor-pointer disabled:opacity-40"
              disabled={totalPages <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-tech text-xs text-slate-100 px-1.5 tabular-nums whitespace-nowrap">
              {currentPage + 1}/{totalPages}
            </span>
            <button
              type="button"
              onClick={() => handleManualPage(currentPage + 1)}
              aria-label="下一页"
              className="p-0.5 text-[#56C2FF] hover:text-white cursor-pointer disabled:opacity-40"
              disabled={totalPages <= 1}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 自动轮播进度倒计时细线 */}
      <div className="relative h-[2px] w-full bg-[#071C44] overflow-hidden shrink-0">
        {isAutoScrolling && totalPages > 1 && (
          <motion.div
            key={`${progressKey}-${currentPage}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: pageIntervalMs / 1000, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-gradient-to-r from-[#38B6FF] via-[#10F278] to-[#FF6A1A]"
          />
        )}
      </div>

      {/* 表头 */}
      <div className="grid grid-cols-[68px_1.5fr_1.15fr_104px] xl:grid-cols-[78px_1.55fr_1.2fr_120px] items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider text-[#90C2FF] border-b border-[#2584FF]/20 shrink-0">
        <div className="text-center">名次</div>
        <div>战队名称</div>
        <div>解题进度</div>
        <div className="text-right pr-1">得分</div>
      </div>

      {/* 榜单主体：参考图前三名高亮光带 + 钴蓝条带排布 */}
      <div className="relative flex-1 min-h-0 overflow-hidden px-2.5 py-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`total-page-${currentPage}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-full grid-rows-10 gap-[3px]"
          >
            {pageTeams.map((team, idx) => {
              const rank = rankLookup.get(team.id) ?? 0;
              const isTop1 = rank === 1;
              const isTop2 = rank === 2;
              const isTop3 = rank === 3;
              const regionName = REGION_MAP[team.region]?.name ?? '';

              const rowStyleClass =
                team.recentEvent === 'first_blood'
                  ? 'animate-row-orange border border-[#FF6A1A]/45'
                  : team.recentEvent === 'score'
                  ? 'animate-row-cyan border border-[#38B6FF]/50'
                  : isTop1
                  ? 'bg-gradient-to-r from-[#1E3B75]/80 via-[#0C275C]/70 to-[#061840]/60 border border-[#FF8C32]/40 shadow-[inset_0_0_20px_rgba(255,120,30,0.12)]'
                  : isTop2
                  ? 'bg-gradient-to-r from-[#13479B]/85 via-[#0B2C6B]/70 to-[#061840]/60 border border-[#42B4FF]/55 shadow-[inset_0_0_22px_rgba(45,156,255,0.2)]'
                  : isTop3
                  ? 'bg-gradient-to-r from-[#183872]/80 via-[#0B2457]/68 to-[#061840]/60 border border-[#F59E0B]/35 shadow-[inset_0_0_16px_rgba(245,158,11,0.1)]'
                  : idx % 2 === 0
                  ? 'bg-[#071C47]/55 border border-[#2584FF]/15 hover:bg-[#0D2B66]/65 hover:border-[#38B6FF]/35'
                  : 'bg-[#05153A]/55 border border-[#2584FF]/12 hover:bg-[#0D2B66]/65 hover:border-[#38B6FF]/35';

              return (
                <div
                  key={team.id}
                  className={`grid grid-cols-[68px_1.5fr_1.15fr_104px] xl:grid-cols-[78px_1.55fr_1.2fr_120px] items-center gap-2 px-2.5 transition-colors ${rowStyleClass}`}
                >
                  {/* 名次列：前三名带奖杯徽章 */}
                  <div className="flex items-center justify-center gap-1.5">
                    {isTop1 ? (
                      <div className="flex items-center gap-1.5 text-[#FFB020] drop-shadow-[0_0_8px_rgba(255,140,30,0.7)]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#FFB020]/60 bg-[#FF8800]/15">
                          <Trophy className="h-3.5 w-3.5 text-[#FFB020]" />
                        </span>
                        <span className="font-display text-base xl:text-lg font-black tabular-nums">
                          01
                        </span>
                      </div>
                    ) : isTop2 ? (
                      <div className="flex items-center gap-1.5 text-[#BCE5FF] drop-shadow-[0_0_8px_rgba(86,194,255,0.65)]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#72C8FF]/65 bg-[#1E90FF]/20">
                          <Trophy className="h-3.5 w-3.5 text-[#9BE0FF]" />
                        </span>
                        <span className="font-display text-base xl:text-lg font-extrabold tabular-nums text-white">
                          02
                        </span>
                      </div>
                    ) : isTop3 ? (
                      <div className="flex items-center gap-1.5 text-[#FFB020] drop-shadow-[0_0_6px_rgba(255,176,32,0.5)]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#F59E0B]/55 bg-[#F59E0B]/15">
                          <Trophy className="h-3.5 w-3.5 text-[#FFB020]" />
                        </span>
                        <span className="font-display text-base xl:text-lg font-extrabold tabular-nums">
                          03
                        </span>
                      </div>
                    ) : (
                      <span className="font-display text-sm xl:text-base font-bold text-slate-200 tabular-nums">
                        {String(rank).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* 战队名称 + 高校/赛区 */}
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`truncate text-sm xl:text-[15px] font-semibold tracking-wide ${
                          isTop1 ? 'text-[#FFD166]' : isTop2 || isTop3 ? 'text-white' : 'text-slate-100'
                        }`}
                      >
                        {team.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-300/75 truncate leading-tight">
                      <span className="truncate">{team.school}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#74C0FF] shrink-0">{regionName}</span>
                    </div>
                  </div>

                  {/* 斜切能量进度条 */}
                  <div className="min-w-0">
                    <EnergyProgressBar solved={team.solved} total={team.totalChallenges} />
                  </div>

                  {/* 得分列：第1名亮橙色，其余纯白高亮 */}
                  <div className="text-right pr-1">
                    <span
                      className={`font-display text-base xl:text-lg font-extrabold tabular-nums tracking-wide ${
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

      {/* 底部页码指示点 */}
      <div className="px-4 py-2 flex items-center justify-between border-t border-[#2584FF]/20 text-xs text-slate-300/80 shrink-0">
        <div className="flex items-center gap-3">
          <span>
            当前显示第{' '}
            <span className="font-tech text-[#56C2FF]">
              {topHundredTeams.length === 0 ? 0 : currentPage * PAGE_SIZE + 1}–
              {Math.min((currentPage + 1) * PAGE_SIZE, topHundredTeams.length)}
            </span>{' '}
            名
          </span>
          <span className="text-slate-500" aria-hidden="true">·</span>
          <span className="text-slate-400">总榜展示 TOP {TOP_LIMIT}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleManualPage(idx)}
              aria-label={`跳转到第 ${idx + 1} 页`}
              className={`h-1.5 transition-all cursor-pointer ${
                idx === currentPage
                  ? 'w-6 bg-[#38B6FF] shadow-[0_0_10px_rgba(56,182,255,0.85)]'
                  : 'w-2.5 bg-[#2584FF]/30 hover:bg-[#38B6FF]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </CyberFrame>
  );
};
