import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class AtsAnalysisDto {
  @ApiProperty({
    example:
      'We are looking for a React developer with AWS, Docker, and TypeScript experience.',
    description: 'Job description to compare the resume against',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  jobDescription: string;
}
