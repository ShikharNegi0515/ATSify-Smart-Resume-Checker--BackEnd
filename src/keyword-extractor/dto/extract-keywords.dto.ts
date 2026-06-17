import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ExtractKeywordsDto {
  @ApiProperty({
    example: 'Experienced software engineer with React, Node.js, and AWS skills.',
    description: 'Raw text to extract keywords from',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  text: string;
}
