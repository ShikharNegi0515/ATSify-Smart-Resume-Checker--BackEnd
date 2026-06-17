import { Injectable } from '@nestjs/common';
import * as fuzz from 'fuzzball';
import { MatchDetail } from '../interfaces/scoring-result.interface';

const FUZZY_MATCH_THRESHOLD = 85;

@Injectable()
export class MatcherService {
  findExactMatch(keyword: string, resumeKeywords: string[]): boolean {
    const normalized = keyword.toLowerCase();
    return resumeKeywords.some((rk) => rk.toLowerCase() === normalized);
  }

  findFuzzyMatch(
    keyword: string,
    resumeKeywords: string[],
  ): { matched: boolean; score: number; matchedKeyword?: string } {
    const normalized = keyword.toLowerCase();
    let bestScore = 0;
    let bestMatch: string | undefined;

    for (const resumeKeyword of resumeKeywords) {
      const score = fuzz.token_set_ratio(normalized, resumeKeyword.toLowerCase());
      if (score > bestScore) {
        bestScore = score;
        bestMatch = resumeKeyword;
      }
    }

    if (bestScore >= FUZZY_MATCH_THRESHOLD) {
      return { matched: true, score: bestScore, matchedKeyword: bestMatch };
    }

    return { matched: false, score: bestScore };
  }

  matchKeyword(
    keyword: string,
    resumeKeywords: string[],
  ): MatchDetail | null {
    if (this.findExactMatch(keyword, resumeKeywords)) {
      return {
        keyword,
        matchType: 'exact',
        score: 100,
      };
    }

    const fuzzyResult = this.findFuzzyMatch(keyword, resumeKeywords);
    if (fuzzyResult.matched) {
      return {
        keyword,
        matchType: 'fuzzy',
        score: fuzzyResult.score,
      };
    }

    return null;
  }
}
