import { Injectable } from '@nestjs/common';
import { removeStopwords } from 'stopword';
import {
  deduplicateKeywords,
  normalizeText,
  tokenizeText,
} from '../../common/utils/text-normalizer.util';

@Injectable()
export class TextCleanerService {
  cleanText(text: string): string {
    return normalizeText(text);
  }

  removeStopWords(tokens: string[]): string[] {
    return removeStopwords(tokens);
  }

  tokenize(text: string): string[] {
    return tokenizeText(text);
  }

  deduplicate(keywords: string[]): string[] {
    return deduplicateKeywords(keywords);
  }
}
