import { Module } from '@nestjs/common';
import { KeywordExtractorModule } from '../keyword-extractor/keyword-extractor.module';
import { ScoringController } from './controllers/scoring.controller';
import { MatcherService } from './services/matcher.service';
import { ScoringService } from './services/scoring.service';

@Module({
  imports: [KeywordExtractorModule],
  controllers: [ScoringController],
  providers: [MatcherService, ScoringService],
  exports: [ScoringService, MatcherService],
})
export class ScoringModule {}
