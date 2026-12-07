export type RegionId = 'north' | 'east' | 'south' | 'central' | 'west';

export interface RegionInfo {
  id: RegionId;
  name: string;
  shortName: string;
  code: string;
}

export type HighlightEventType = 'first_blood' | 'score' | null;

export interface TeamEntry {
  id: string;
  name: string;
  school: string;
  region: RegionId;
  solved: number;
  totalChallenges: number;
  score: number;
  firstBloodCount: number;
  lastSolveTime: string;
  recentEvent: HighlightEventType;
  lastScoreDelta?: number;
}
