import { ScoreBreakdown } from '../../scoring/interfaces/scoring-result.interface';

export interface AtsAnalysisReport {
  atsScore: number;
  scoreBreakdown: ScoreBreakdown;
  strengths: string[];
  weaknesses: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  resumeKeywords?: string[];
  jobDescriptionKeywords?: string[];
  extractedTextLength?: number;
  fileType?: string;
}
