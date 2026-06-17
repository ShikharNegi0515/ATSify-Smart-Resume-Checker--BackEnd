import { Module } from '@nestjs/common';
import { KeywordExtractorController } from './controllers/keyword-extractor.controller';
import { KeywordExtractorService } from './services/keyword-extractor.service';
import { TextCleanerService } from './services/text-cleaner.service';

@Module({
  controllers: [KeywordExtractorController],
  providers: [TextCleanerService, KeywordExtractorService],
  exports: [KeywordExtractorService, TextCleanerService],
})
export class KeywordExtractorModule {}
