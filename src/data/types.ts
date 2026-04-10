export type Level = 'L' | 'M' | 'H';

export interface DimensionMeta {
  name: string;
  model: string;
}

export interface QuestionOption {
  label: string;
  value: number;
}

export interface Question {
  id: string;
  dim?: string;
  special?: boolean;
  kind?: string;
  text: string;
  options: QuestionOption[];
}

export interface TypeInfo {
  code: string;
  cn: string;
  intro: string;
  desc: string;
}

export interface NormalType {
  code: string;
  pattern: string;
}

export interface RankedType extends NormalType, TypeInfo {
  distance: number;
  exact: number;
  similarity: number;
}

export interface ComputeResultOutput {
  rawScores: Record<string, number>;
  levels: Record<string, Level>;
  ranked: RankedType[];
  bestNormal: RankedType;
  finalType: TypeInfo;
  modeKicker: string;
  badge: string;
  sub: string;
  special: boolean;
  secondaryType: RankedType | null;
}
