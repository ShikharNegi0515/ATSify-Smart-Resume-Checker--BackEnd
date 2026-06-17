import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

export class CalculateScoreDto {
  @ApiProperty({
    example: 'John Doe. Experienced in React, AWS. 5 years of experience...',
    description: 'The raw text extracted from the resume',
  })
  @IsString()
  @IsNotEmpty()
  resumeText: string;
  @ApiProperty({
    example: ['react', 'javascript', 'node.js', 'aws', 'docker'],
    description: 'Keywords extracted from the resume',
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  resumeKeywords: string[];

  @ApiProperty({
    example: 'We are looking for a React developer with AWS and Docker experience.',
    description: 'Job description text to extract and compare keywords against',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  jobDescription: string;
}
