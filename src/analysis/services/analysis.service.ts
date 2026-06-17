import { Injectable } from '@nestjs/common';
import {
  isDocxFile,
  isImageFile,
  isPdfFile,
} from '../../common/utils/file-type.util';
import { KeywordExtractorService } from '../../keyword-extractor/services/keyword-extractor.service';
import { OcrService } from '../../ocr/services/ocr.service';
import { ParserService } from '../../parser/services/parser.service';
import { ScoringService } from '../../scoring/services/scoring.service';
import { UploadService } from '../../upload/services/upload.service';
import { AtsAnalysisReport } from '../interfaces/ats-analysis.interface';

@Injectable()
export class AnalysisService {
  constructor(
    private readonly uploadService: UploadService,
    private readonly parserService: ParserService,
    private readonly ocrService: OcrService,
    private readonly keywordExtractorService: KeywordExtractorService,
    private readonly scoringService: ScoringService,
  ) {}

  async analyzeAts(
    file: Express.Multer.File,
    jobDescription: string,
  ): Promise<AtsAnalysisReport> {
    const uploadResult = await this.uploadService.uploadResume(file);

    try {
      const { text, fileType } = await this.extractTextFromFile(file);
      const resumeExtraction =
        this.keywordExtractorService.extractKeywords(text);
      const jdExtraction =
        this.keywordExtractorService.extractKeywords(jobDescription);

      const scoringResult = this.scoringService.calculateScore(
        text,
        resumeExtraction.keywords,
        jobDescription,
      );

      return {
        atsScore: scoringResult.atsScore,
        scoreBreakdown: scoringResult.scoreBreakdown,
        strengths: scoringResult.strengths,
        weaknesses: scoringResult.weaknesses,
        matchedKeywords: scoringResult.matchedKeywords,
        missingKeywords: scoringResult.missingKeywords,
        suggestions: scoringResult.suggestions,
        resumeKeywords: resumeExtraction.keywords,
        jobDescriptionKeywords: jdExtraction.keywords,
        extractedTextLength: text.length,
        fileType,
      };
    } finally {
      await this.uploadService.deleteUploadedFile(uploadResult.fileId);
    }
  }

  private async extractTextFromFile(
    file: Express.Multer.File,
  ): Promise<{ text: string; fileType: string }> {
    if (isPdfFile(file.mimetype, file.originalname)) {
      const result = await this.parserService.parseFile(file);
      return { text: result.text, fileType: 'pdf' };
    }

    if (isDocxFile(file.mimetype, file.originalname)) {
      const result = await this.parserService.parseFile(file);
      return { text: result.text, fileType: 'docx' };
    }

    if (isImageFile(file.mimetype, file.originalname)) {
      const result = await this.ocrService.extractText(file);
      return { text: result.text, fileType: 'image' };
    }

    const result = await this.parserService.parseFile(file);
    return { text: result.text, fileType: result.fileType };
  }
}
