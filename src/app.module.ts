import { Module } from '@nestjs/common';
import { AnalysisModule } from './analysis/analysis.module';
import { KeywordExtractorModule } from './keyword-extractor/keyword-extractor.module';
import { OcrModule } from './ocr/ocr.module';
import { ParserModule } from './parser/parser.module';
import { ScoringModule } from './scoring/scoring.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    UploadModule,
    ParserModule,
    OcrModule,
    KeywordExtractorModule,
    ScoringModule,
    AnalysisModule,
  ],
})
export class AppModule {}
