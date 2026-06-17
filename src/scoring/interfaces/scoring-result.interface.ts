export interface ScoreBreakdown {
  skillsMatch: number;
  semanticRelevance: number;
  experienceRelevance: number;
  projectRelevance: number;
  resumeCompleteness: number;
  achievementImpact: number;
  formattingQuality: number;
  educationAndCertifications: number;
}

export interface MatchDetail {
  keyword: string;
  matchType: 'exact' | 'fuzzy';
  score: number;
}

export interface ScoringResult {
  atsScore: number;
  scoreBreakdown: ScoreBreakdown;
  strengths: string[];
  weaknesses: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  matchDetails?: MatchDetail[]; // Keep optional for internal use
}
