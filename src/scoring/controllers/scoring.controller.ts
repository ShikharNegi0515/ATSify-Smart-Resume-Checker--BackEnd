import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CalculateScoreDto } from '../dto/calculate-score.dto';
import { ScoreResponseDto } from '../dto/score-response.dto';
import { ScoringService } from '../services/scoring.service';

@ApiTags('Scoring')
@Controller('score')
export class ScoringController {
  constructor(private readonly scoringService: ScoringService) {}

  @Post('calculate')
  @ApiOperation({
    summary: 'Compare resume keywords against job description and calculate ATS score',
  })
  @ApiResponse({ status: 201, type: ScoreResponseDto })
  calculateScore(@Body() dto: CalculateScoreDto): ScoreResponseDto {
    return this.scoringService.calculateScore(
      dto.resumeText,
      dto.resumeKeywords,
      dto.jobDescription,
    );
  }
}
