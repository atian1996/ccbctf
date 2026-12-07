import { useCallback, useEffect, useState } from 'react';
import { GreatWallBackdrop } from './components/GreatWallBackdrop';
import { HeaderBanner } from './components/HeaderBanner';
import { RegionalLeaderboards } from './components/RegionalLeaderboards';
import { TotalLeaderboard } from './components/TotalLeaderboard';
import { INITIAL_TEAMS, TOTAL_PARTICIPATING_TEAMS } from './data/mockLeaderboard';
import { TeamEntry } from './types/leaderboard';

export default function App() {
  const [teams, setTeams] = useState<TeamEntry[]>(INITIAL_TEAMS);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(2 * 3600 + 47 * 60 + 18);
  const isAutoScrolling = true;

  // 赛事倒计时每秒递减
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // 触发一次实时得分或一血刷新，体现动态榜单位次变化与行闪烁效果
  const triggerScorePulse = useCallback(() => {
    setTeams((prevTeams) => {
      const candidates = prevTeams.filter((t) => t.solved < t.totalChallenges);
      if (candidates.length === 0) return prevTeams;

      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      const isFirstBlood = Math.random() < 0.32;
      const delta = isFirstBlood ? 420 : 280 + Math.floor(Math.random() * 4) * 30;
      const now = new Date();
      const timeStr = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, '0'))
        .join(':');

      return prevTeams.map((team) => {
        if (team.id === picked.id) {
          return {
            ...team,
            solved: Math.min(team.totalChallenges, team.solved + 1),
            score: team.score + delta,
            firstBloodCount: isFirstBlood ? team.firstBloodCount + 1 : team.firstBloodCount,
            lastSolveTime: timeStr,
            recentEvent: isFirstBlood ? 'first_blood' : 'score',
            lastScoreDelta: delta,
          };
        }
        // 清理过早的高亮，仅保留最近激活的2-3支队伍微弱闪烁
        return team.recentEvent && Math.random() < 0.45
          ? { ...team, recentEvent: null, lastScoreDelta: undefined }
          : team;
      });
    });
  }, []);

  // 自动模式下每14秒模拟一次赛场实时解题脉冲
  useEffect(() => {
    if (!isAutoScrolling) return;
    const pulseTimer = window.setInterval(() => {
      triggerScorePulse();
    }, 14000);
    return () => window.clearInterval(pulseTimer);
  }, [isAutoScrolling, triggerScorePulse]);

  return (
    <div className="relative flex min-h-screen lg:h-screen lg:overflow-hidden flex-col justify-between bg-[#060E1C] text-slate-100">
      {/* 全息长城与星空赛博底纹 */}
      <GreatWallBackdrop />

      {/* 顶部双行主标题与对称状态/倒计时栏 */}
      <HeaderBanner
        remainingSeconds={remainingSeconds}
        totalTeams={TOTAL_PARTICIPATING_TEAMS}
      />

      {/* 主体两栏结构：左60%总排行榜 + 右40%五大赛区TOP10轮播 */}
      <main className="relative z-10 flex-1 min-h-0 w-full px-4 py-1.5 pb-3 lg:px-6">
        <div className="grid h-full min-h-0 grid-cols-1 gap-3 lg:grid-cols-[60fr_40fr] xl:gap-4">
          <section aria-label="总排行榜" className="min-h-[540px] lg:min-h-0 h-full">
            <TotalLeaderboard
              teams={teams}
              isAutoScrolling={isAutoScrolling}
              pageIntervalMs={10000}
            />
          </section>

          <section aria-label="分赛区TOP10排行榜" className="min-h-[540px] lg:min-h-0 h-full">
            <RegionalLeaderboards
              teams={teams}
              isAutoScrolling={isAutoScrolling}
              pageIntervalMs={10000}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
