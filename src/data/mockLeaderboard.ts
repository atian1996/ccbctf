import { RegionInfo, TeamEntry } from '../types/leaderboard';

export const TOTAL_CHALLENGES = 45;

export const REGIONS: RegionInfo[] = [
  { id: 'north', name: '华北赛区', shortName: '华北', code: 'NC' },
  { id: 'east', name: '华东赛区', shortName: '华东', code: 'EC' },
  { id: 'south', name: '华南赛区', shortName: '华南', code: 'SC' },
  { id: 'central', name: '华中赛区', shortName: '华中', code: 'CC' },
  { id: 'west', name: '西部赛区', shortName: '西部', code: 'WC' },
];

export const REGION_MAP: Record<string, RegionInfo> = Object.fromEntries(
  REGIONS.map((r) => [r.id, r])
);

export const INITIAL_TEAMS: TeamEntry[] = [
  // 华北赛区 (10支)
  { id: 'n-01', name: 'BlueLotus·长城守卫', school: '清华大学', region: 'north', solved: 42, totalChallenges: 45, score: 4860, firstBloodCount: 3, lastSolveTime: '14:22:08', recentEvent: 'first_blood', lastScoreDelta: 450 },
  { id: 'n-02', name: 'LancetDefense', school: '北京航空航天大学', region: 'north', solved: 39, totalChallenges: 45, score: 4520, firstBloodCount: 2, lastSolveTime: '14:19:41', recentEvent: null },
  { id: 'n-03', name: 'Nepnep·玄武盾', school: '北京邮电大学', region: 'north', solved: 36, totalChallenges: 45, score: 4180, firstBloodCount: 1, lastSolveTime: '14:20:55', recentEvent: 'score', lastScoreDelta: 320 },
  { id: 'n-04', name: 'DubheSecurity', school: '中国科学院大学', region: 'north', solved: 33, totalChallenges: 45, score: 3890, firstBloodCount: 0, lastSolveTime: '14:11:12', recentEvent: null },
  { id: 'n-05', name: 'NKU_CyberGuard', school: '南开大学', region: 'north', solved: 30, totalChallenges: 45, score: 3560, firstBloodCount: 0, lastSolveTime: '14:05:33', recentEvent: null },
  { id: 'n-06', name: 'TJU_IronWall', school: '天津大学', region: 'north', solved: 27, totalChallenges: 45, score: 3210, firstBloodCount: 0, lastSolveTime: '13:58:19', recentEvent: null },
  { id: 'n-07', name: 'RUC_AegisLab', school: '中国人民大学', region: 'north', solved: 24, totalChallenges: 45, score: 2870, firstBloodCount: 0, lastSolveTime: '13:47:02', recentEvent: null },
  { id: 'n-08', name: 'USTB_ShieldOps', school: '北京科技大学', region: 'north', solved: 21, totalChallenges: 45, score: 2490, firstBloodCount: 0, lastSolveTime: '13:34:28', recentEvent: null },
  { id: 'n-09', name: 'BIT_BeaconZero', school: '北京理工大学', region: 'north', solved: 18, totalChallenges: 45, score: 2140, firstBloodCount: 0, lastSolveTime: '13:20:44', recentEvent: null },
  { id: 'n-10', name: 'SDU_Polaris', school: '山东大学', region: 'north', solved: 15, totalChallenges: 45, score: 1790, firstBloodCount: 0, lastSolveTime: '13:10:15', recentEvent: null },

  // 华东赛区 (10支)
  { id: 'e-01', name: 'AAA·星火防线', school: '浙江大学', region: 'east', solved: 41, totalChallenges: 45, score: 4790, firstBloodCount: 2, lastSolveTime: '14:21:30', recentEvent: 'score', lastScoreDelta: 380 },
  { id: 'e-02', name: '0ops·烽燧', school: '上海交通大学', region: 'east', solved: 40, totalChallenges: 45, score: 4610, firstBloodCount: 2, lastSolveTime: '14:18:17', recentEvent: 'first_blood', lastScoreDelta: 420 },
  { id: 'e-03', name: 'FDU_Whitzard', school: '复旦大学', region: 'east', solved: 37, totalChallenges: 45, score: 4240, firstBloodCount: 1, lastSolveTime: '14:16:04', recentEvent: null },
  { id: 'e-04', name: 'Nebula·量子堡垒', school: '中国科学技术大学', region: 'east', solved: 34, totalChallenges: 45, score: 3940, firstBloodCount: 0, lastSolveTime: '14:09:49', recentEvent: null },
  { id: 'e-05', name: 'NJU_ZeroDayDef', school: '南京大学', region: 'east', solved: 31, totalChallenges: 45, score: 3630, firstBloodCount: 0, lastSolveTime: '14:01:21', recentEvent: null },
  { id: 'e-06', name: 'SEU_SUS_Lab', school: '东南大学', region: 'east', solved: 28, totalChallenges: 45, score: 3290, firstBloodCount: 0, lastSolveTime: '13:52:10', recentEvent: null },
  { id: 'e-07', name: 'HDU_Vidar', school: '杭州电子科技大学', region: 'east', solved: 26, totalChallenges: 45, score: 3150, firstBloodCount: 0, lastSolveTime: '13:45:37', recentEvent: null },
  { id: 'e-08', name: 'TJU_PwnGuard', school: '同济大学', region: 'east', solved: 22, totalChallenges: 45, score: 2560, firstBloodCount: 0, lastSolveTime: '13:31:50', recentEvent: null },
  { id: 'e-09', name: 'NUAA_SkyShield', school: '南京航空航天大学', region: 'east', solved: 19, totalChallenges: 45, score: 2220, firstBloodCount: 0, lastSolveTime: '13:18:09', recentEvent: null },
  { id: 'e-10', name: 'XMU_DeepSea', school: '厦门大学', region: 'east', solved: 16, totalChallenges: 45, score: 1850, firstBloodCount: 0, lastSolveTime: '13:06:54', recentEvent: null },

  // 华南赛区 (10支)
  { id: 's-01', name: 'SYSU_Kap0k', school: '中山大学', region: 'south', solved: 38, totalChallenges: 45, score: 4470, firstBloodCount: 1, lastSolveTime: '14:21:03', recentEvent: 'score', lastScoreDelta: 350 },
  { id: 's-02', name: 'SCUT_RedBud', school: '华南理工大学', region: 'south', solved: 35, totalChallenges: 45, score: 4120, firstBloodCount: 1, lastSolveTime: '14:15:29', recentEvent: null },
  { id: 's-03', name: 'SUSTech_Aurora', school: '南方科技大学', region: 'south', solved: 32, totalChallenges: 45, score: 3780, firstBloodCount: 0, lastSolveTime: '14:07:16', recentEvent: null },
  { id: 's-04', name: 'SZU_AuroraSec', school: '深圳大学', region: 'south', solved: 29, totalChallenges: 45, score: 3440, firstBloodCount: 0, lastSolveTime: '13:59:42', recentEvent: null },
  { id: 's-05', name: 'JNU_Xp0int', school: '暨南大学', region: 'south', solved: 26, totalChallenges: 45, score: 3090, firstBloodCount: 0, lastSolveTime: '13:49:18', recentEvent: null },
  { id: 's-06', name: 'GUET_SevenStars', school: '桂林电子科技大学', region: 'south', solved: 23, totalChallenges: 45, score: 2740, firstBloodCount: 0, lastSolveTime: '13:38:05', recentEvent: null },
  { id: 's-07', name: 'GDUT_Sentinel', school: '广东工业大学', region: 'south', solved: 20, totalChallenges: 45, score: 2410, firstBloodCount: 0, lastSolveTime: '13:26:41', recentEvent: null },
  { id: 's-08', name: 'HNU_HainanWall', school: '海南大学', region: 'south', solved: 17, totalChallenges: 45, score: 2050, firstBloodCount: 0, lastSolveTime: '13:14:22', recentEvent: null },
  { id: 's-09', name: 'GZHU_FangBinxing', school: '广州大学', region: 'south', solved: 15, totalChallenges: 45, score: 1710, firstBloodCount: 0, lastSolveTime: '13:02:11', recentEvent: null },
  { id: 's-10', name: 'GXU_CipherCore', school: '广西大学', region: 'south', solved: 12, totalChallenges: 45, score: 1380, firstBloodCount: 0, lastSolveTime: '12:51:39', recentEvent: null },

  // 华中赛区 (10支)
  { id: 'c-01', name: 'WHU_L3H_Sec', school: '武汉大学', region: 'central', solved: 38, totalChallenges: 45, score: 4380, firstBloodCount: 1, lastSolveTime: '14:20:11', recentEvent: null },
  { id: 'c-02', name: 'HUST_DianGuard', school: '华中科技大学', region: 'central', solved: 35, totalChallenges: 45, score: 4050, firstBloodCount: 1, lastSolveTime: '14:13:45', recentEvent: 'score', lastScoreDelta: 300 },
  { id: 'c-03', name: 'CSU_PolarShield', school: '中南大学', region: 'central', solved: 30, totalChallenges: 45, score: 3520, firstBloodCount: 0, lastSolveTime: '14:03:58', recentEvent: null },
  { id: 'c-04', name: 'HNU_YueluSec', school: '湖南大学', region: 'central', solved: 27, totalChallenges: 45, score: 3180, firstBloodCount: 0, lastSolveTime: '13:55:27', recentEvent: null },
  { id: 'c-05', name: 'ZZU_Zhongyuan', school: '郑州大学', region: 'central', solved: 24, totalChallenges: 45, score: 2810, firstBloodCount: 0, lastSolveTime: '13:41:14', recentEvent: null },
  { id: 'c-06', name: 'WUT_SailArmor', school: '武汉理工大学', region: 'central', solved: 21, totalChallenges: 45, score: 2450, firstBloodCount: 0, lastSolveTime: '13:29:03', recentEvent: null },
  { id: 'c-07', name: 'NCU_GanShield', school: '南昌大学', region: 'central', solved: 18, totalChallenges: 45, score: 2090, firstBloodCount: 0, lastSolveTime: '13:17:46', recentEvent: null },
  { id: 'c-08', name: 'XTU_ZeroTrust', school: '湘潭大学', region: 'central', solved: 15, totalChallenges: 45, score: 1740, firstBloodCount: 0, lastSolveTime: '13:08:31', recentEvent: null },
  { id: 'c-09', name: 'CCNU_NetMatrix', school: '华中师范大学', region: 'central', solved: 13, totalChallenges: 45, score: 1420, firstBloodCount: 0, lastSolveTime: '12:55:19', recentEvent: null },
  { id: 'c-10', name: 'HAU_IronBastion', school: '河南工业大学', region: 'central', solved: 11, totalChallenges: 45, score: 1290, firstBloodCount: 0, lastSolveTime: '12:44:07', recentEvent: null },

  // 西部赛区 (10支)
  { id: 'w-01', name: 'XDU_L_Team', school: '西安电子科技大学', region: 'west', solved: 38, totalChallenges: 45, score: 4410, firstBloodCount: 1, lastSolveTime: '14:19:50', recentEvent: 'first_blood', lastScoreDelta: 400 },
  { id: 'w-02', name: 'UESTC_CNSS', school: '电子科技大学', region: 'west', solved: 35, totalChallenges: 45, score: 4090, firstBloodCount: 0, lastSolveTime: '14:14:12', recentEvent: null },
  { id: 'w-03', name: 'XJTU_Aegis', school: '西安交通大学', region: 'west', solved: 32, totalChallenges: 45, score: 3740, firstBloodCount: 0, lastSolveTime: '14:06:09', recentEvent: null },
  { id: 'w-04', name: 'SCU_Syclover', school: '四川大学', region: 'west', solved: 29, totalChallenges: 45, score: 3390, firstBloodCount: 0, lastSolveTime: '13:57:34', recentEvent: null },
  { id: 'w-05', name: 'NWPU_WingGuard', school: '西北工业大学', region: 'west', solved: 26, totalChallenges: 45, score: 3040, firstBloodCount: 0, lastSolveTime: '13:44:51', recentEvent: null },
  { id: 'w-06', name: 'CQU_ChongqingSec', school: '重庆大学', region: 'west', solved: 23, totalChallenges: 45, score: 2680, firstBloodCount: 0, lastSolveTime: '13:33:17', recentEvent: null },
  { id: 'w-07', name: 'CQUPT_RedRock', school: '重庆邮电大学', region: 'west', solved: 20, totalChallenges: 45, score: 2350, firstBloodCount: 0, lastSolveTime: '13:21:40', recentEvent: null },
  { id: 'w-08', name: 'LZU_HexiWatch', school: '兰州大学', region: 'west', solved: 17, totalChallenges: 45, score: 1980, firstBloodCount: 0, lastSolveTime: '13:11:25', recentEvent: null },
  { id: 'w-09', name: 'YNU_YunShield', school: '云南大学', region: 'west', solved: 14, totalChallenges: 45, score: 1640, firstBloodCount: 0, lastSolveTime: '12:58:02', recentEvent: null },
  { id: 'w-10', name: 'XJU_SilkBeacon', school: '新疆大学', region: 'west', solved: 11, totalChallenges: 45, score: 1320, firstBloodCount: 0, lastSolveTime: '12:47:18', recentEvent: null },
];
