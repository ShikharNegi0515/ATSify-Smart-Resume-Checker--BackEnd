import { Injectable } from '@nestjs/common';
import { TECH_KEYWORDS } from '../../common/constants/tech-keywords.constants';
import { KeywordExtractionResult } from '../interfaces/keyword-result.interface';
import { TextCleanerService } from './text-cleaner.service';

@Injectable()
export class KeywordExtractorService {
  constructor(private readonly textCleanerService: TextCleanerService) {}

  extractKeywords(text: string): KeywordExtractionResult {
    const cleanedText = this.textCleanerService.cleanText(text);
    const tokens = this.textCleanerService.tokenize(cleanedText);
    const withoutStopWords = this.textCleanerService.removeStopWords(tokens);

    const techKeywords = this.extractTechKeywords(cleanedText);
    const significantTokens = withoutStopWords.filter(
      (token) => token.length > 2,
    );

    const combined = this.textCleanerService.deduplicate([
      ...techKeywords,
    ]);

    return {
      keywords: combined,
      totalKeywords: combined.length,
      cleanedTextLength: cleanedText.length,
    };
  }

  private extractTechKeywords(text: string): string[] {
    const found: string[] = [];

    for (const keyword of TECH_KEYWORDS) {
      if (text.includes(keyword.toLowerCase())) {
        found.push(keyword.toLowerCase());
      }
    }

    return found;
  }
}
