import { Module } from '@nestjs/common';
import { KeywordExtractorModule } from '../keyword-extractor/keyword-extractor.module';
import { OcrModule } from '../ocr/ocr.module';
import { ParserModule } from '../parser/parser.module';
import { ScoringModule } from '../scoring/scoring.module';
import { UploadModule } from '../upload/upload.module';
import { AnalysisController } from './controllers/analysis.controller';
import { AnalysisService } from './services/analysis.service';

@Module({
  imports: [
    UploadModule,
    ParserModule,
    OcrModule,
    KeywordExtractorModule,
    ScoringModule,
  ],
  controllers: [AnalysisController],
  providers: [AnalysisService],
  exports: [AnalysisService],
})
export class AnalysisModule {}
