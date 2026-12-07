import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Flame, Trophy, Zap } from 'lucide-react';
import { REGION_MAP } from '../data/mockLeaderboard';
import { TeamEntry } from '../types/leaderboard';
import { CyberFrame, PanelTitleGlyph } from './CyberFrame';

interface TotalLeaderboardProps {
  teams: TeamEntry[];
  isAutoScrolling: boolean;
  pageIntervalMs?: number;
}

const PAGE_SIZE = 10;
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
                  ? 'bg-[#00FF66] shadow-[0_0_6px_rgba(0,255,102,0.5)]'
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
      <div className="font-tech text-xs xl:text-[13px] font-semibold tabular-nums whitespace-nowrap shrink-0 w-[88px] text-right">
        <span className="text-[#00FF66]">{solved}</span>
        <span className="text-slate-400">/{total}</span>
        <span className="ml-1 text-[10px] text-slate-400 hidden xl:inline">({ratio}%)</span>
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

  const sortedTeams = useMemo(() => {
    return [...teams].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.solved !== a.solved) return b.solved - a.solved;
      return a.lastSolveTime.localeCompare(b.lastSolveTime);
    });
  }, [teams]);

  const rankLookup = useMemo(() => {
    const map = new Map<string, number>();
    sortedTeams.forEach((team, idx) => map.set(team.id, idx + 1));
    return map;
  }, [sortedTeams]);

  const totalPages = Math.max(1, Math.ceil(sortedTeams.length / PAGE_SIZE));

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

  const pageTeams = sortedTeams.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  return (
    <CyberFrame className="h-full min-h-0" contentClassName="overflow-hidden">
      {/* 参考图风格顶部渐变标题栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#00E5FF]/20 bg-gradient-to-r from-[#0A254D]/70 via-[#071836]/40 to-transparent shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <PanelTitleGlyph />
          <h3 className="text-sm xl:text-base font-bold tracking-wider text-[#B6F0FF] whitespace-nowrap">
            总排行榜
          </h3>
          <span className="font-tech text-[11px] tracking-widest text-[#00E5FF]/75 uppercase whitespace-nowrap">
            Overall Ranking
          </span>
        </div>

        {/* 手动翻页控件 */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 border border-[#00E5FF]/30 bg-[#051228]/90 px-1.5 py-0.5">
            <button
              type="button"
              onClick={() => handleManualPage(currentPage - 1)}
              aria-label="上一页"
              className="p-0.5 text-[#00E5FF] hover:text-white cursor-pointer disabled:opacity-40"
              disabled={totalPages <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-tech text-xs text-slate-200 px-1.5 tabular-nums whitespace-nowrap">
              {currentPage + 1}/{totalPages}
            </span>
            <button
              type="button"
              onClick={() => handleManualPage(currentPage + 1)}
              aria-label="下一页"
              className="p-0.5 text-[#00E5FF] hover:text-white cursor-pointer disabled:opacity-40"
              disabled={totalPages <= 1}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 自动轮播进度倒计时细线 */}
      <div className="relative h-[2px] w-full bg-[#091B38] overflow-hidden shrink-0">
        {isAutoScrolling && totalPages > 1 && (
          <motion.div
            key={`${progressKey}-${currentPage}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: pageIntervalMs / 1000, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-gradient-to-r from-[#00E5FF] via-[#00FF66] to-[#FF5C00]"
          />
        )}
      </div>

      {/* 表头 */}
      <div className="grid grid-cols-[68px_1.5fr_1.15fr_104px] xl:grid-cols-[78px_1.55fr_1.2fr_120px] items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider text-slate-400 border-b border-[#00E5FF]/15 shrink-0">
        <div className="text-center">名次</div>
        <div>战队名称</div>
        <div>解题进度</div>
        <div className="text-right pr-1">得分</div>
      </div>

      {/* 榜单主体：通透无边框行 + 精细底分割线 */}
      <div className="relative flex-1 min-h-0 overflow-hidden px-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={`total-page-${currentPage}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-full grid-rows-10"
          >
            {pageTeams.map((team) => {
              const rank = rankLookup.get(team.id) ?? 0;
              const isTop1 = rank === 1;
              const isTop3 = rank >= 1 && rank <= 3;
              const regionName = REGION_MAP[team.region]?.name ?? '';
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
                  className={`grid grid-cols-[68px_1.5fr_1.15fr_104px] xl:grid-cols-[78px_1.55fr_1.2fr_120px] items-center gap-2 px-2.5 border-b border-[#00E5FF]/10 last:border-b-0 transition-colors ${rowFlashClass}`}
                >
                  {/* 名次列 */}
                  <div className="flex items-center justify-center gap-1.5">
                    {isTop1 ? (
                      <div className="flex items-center gap-1 text-[#FF5C00] drop-shadow-[0_0_8px_rgba(255,92,0,0.75)]">
                        <Flame className="h-4 w-4 fill-[#FF5C00] text-[#FFD166]" />
                        <span className="font-display text-lg xl:text-xl font-black tabular-nums">
                          01
                        </span>
                      </div>
                    ) : isTop3 ? (
                      <div className="flex items-center gap-1 text-[#FFD166] drop-shadow-[0_0_6px_rgba(255,209,102,0.5)]">
                        <Trophy className="h-3.5 w-3.5 text-[#FFD166]" />
                        <span className="font-display text-base xl:text-lg font-extrabold tabular-nums">
                          {String(rank).padStart(2, '0')}
                        </span>
                      </div>
                    ) : (
                      <span className="font-display text-sm xl:text-base font-bold text-slate-300 tabular-nums">
                        {String(rank).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* 战队名称 + 高校/赛区 + 一血/近期得分标记 */}
                  <div className="min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`truncate text-sm xl:text-[15px] font-semibold tracking-wide ${
                          isTop1 ? 'text-[#FFD166]' : isTop3 ? 'text-white' : 'text-slate-100'
                        }`}
                      >
                        {team.name}
                      </span>
                      {team.recentEvent === 'first_blood' && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#FF5C00] whitespace-nowrap shrink-0">
                          <Flame className="h-3 w-3 fill-[#FF5C00]" />
                          一血 +{team.lastScoreDelta ?? 400}
                        </span>
                      )}
                      {team.recentEvent === 'score' && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#00E5FF] whitespace-nowrap shrink-0">
                          <Zap className="h-3 w-3" />
                          +{team.lastScoreDelta ?? 300}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate leading-tight">
                      <span className="truncate">{team.school}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#7CEEFF]/80 shrink-0">{regionName}</span>
                    </div>
                  </div>

                  {/* 斜切能量进度条 */}
                  <div className="min-w-0">
                    <EnergyProgressBar solved={team.solved} total={team.totalChallenges} />
                  </div>

                  {/* 得分列 */}
                  <div className="text-right pr-1">
                    <span
                      className={`font-display text-base xl:text-lg font-extrabold tabular-nums tracking-wide ${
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

      {/* 底部页码指示点 */}
      <div className="px-4 py-2 flex items-center justify-between border-t border-[#00E5FF]/15 text-xs text-slate-400 shrink-0">
        <div className="flex items-center gap-3">
          <span>
            当前显示第{' '}
            <span className="font-tech text-[#00E5FF]">
              {sortedTeams.length === 0 ? 0 : currentPage * PAGE_SIZE + 1}–
              {Math.min((currentPage + 1) * PAGE_SIZE, sortedTeams.length)}
            </span>{' '}
            名
          </span>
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
                  ? 'w-6 bg-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.75)]'
                  : 'w-2.5 bg-[#00E5FF]/25 hover:bg-[#00E5FF]/55'
              }`}
            />
          ))}
        </div>
      </div>
    </CyberFrame>
  );
};
