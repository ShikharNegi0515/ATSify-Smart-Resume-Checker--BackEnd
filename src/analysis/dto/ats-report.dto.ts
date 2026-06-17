import { ApiProperty } from '@nestjs/swagger';
import { ScoreBreakdownDto } from '../../scoring/dto/score-response.dto';

export class AtsReportDto {
  @ApiProperty({ example: 87 })
  atsScore: number;

  @ApiProperty({ type: ScoreBreakdownDto })
  scoreBreakdown: ScoreBreakdownDto;

  @ApiProperty({ example: ['Strong match for technical skills'], type: [String] })
  strengths: string[];

  @ApiProperty({ example: ['Missing experience in AWS'], type: [String] })
  weaknesses: string[];

  @ApiProperty({ example: ['react', 'javascript', 'node.js'], type: [String] })
  matchedKeywords: string[];

  @ApiProperty({ example: ['docker', 'aws'], type: [String] })
  missingKeywords: string[];

  @ApiProperty({
    example: [
      'Add Docker experience to demonstrate containerization skills.',
      'Include AWS projects to show cloud deployment experience.',
    ],
    type: [String],
  })
  suggestions: string[];

  @ApiProperty({ example: ['react', 'javascript', 'html'], type: [String], required: false })
  resumeKeywords?: string[];

  @ApiProperty({ example: ['react', 'aws', 'docker'], type: [String], required: false })
  jobDescriptionKeywords?: string[];

  @ApiProperty({ example: 4520, required: false })
  extractedTextLength?: number;

  @ApiProperty({ example: 'pdf', required: false })
  fileType?: string;
}
