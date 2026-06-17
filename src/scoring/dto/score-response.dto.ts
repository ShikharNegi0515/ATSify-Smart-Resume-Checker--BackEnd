import { ApiProperty } from '@nestjs/swagger';
import { ScoreBreakdown } from '../interfaces/scoring-result.interface';

export class ScoreBreakdownDto implements ScoreBreakdown {
  @ApiProperty({ example: 90 }) skillsMatch: number;
  @ApiProperty({ example: 85 }) semanticRelevance: number;
  @ApiProperty({ example: 80 }) experienceRelevance: number;
  @ApiProperty({ example: 92 }) projectRelevance: number;
  @ApiProperty({ example: 100 }) resumeCompleteness: number;
  @ApiProperty({ example: 75 }) achievementImpact: number;
  @ApiProperty({ example: 95 }) formattingQuality: number;
  @ApiProperty({ example: 80 }) educationAndCertifications: number;
}

export class MatchDetailDto {
  @ApiProperty({ example: 'react' })
  keyword: string;

  @ApiProperty({ example: 'exact', enum: ['exact', 'fuzzy'] })
  matchType: 'exact' | 'fuzzy';

  @ApiProperty({ example: 100 })
  score: number;
}

export class ScoreResponseDto {
  @ApiProperty({ example: 87 })
  atsScore: number;

  @ApiProperty({ type: ScoreBreakdownDto })
  scoreBreakdown: ScoreBreakdownDto;

  @ApiProperty({ example: ['Strong match for technical skills'], type: [String] })
  strengths: string[];

  @ApiProperty({ example: ['Missing experience in AWS'], type: [String] })
  weaknesses: string[];

  @ApiProperty({ example: ['react', 'javascript'], type: [String] })
  matchedKeywords: string[];

  @ApiProperty({ example: ['aws', 'docker'], type: [String] })
  missingKeywords: string[];

  @ApiProperty({ example: ['Add AWS to your resume if you have it'], type: [String] })
  suggestions: string[];

  @ApiProperty({ type: [MatchDetailDto], required: false })
  matchDetails?: MatchDetailDto[];
}
