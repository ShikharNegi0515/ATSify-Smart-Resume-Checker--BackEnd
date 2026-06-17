import { ApiProperty } from '@nestjs/swagger';

export class KeywordResponseDto {
  @ApiProperty({
    example: ['react', 'node.js', 'aws', 'software engineer', 'typescript'],
    type: [String],
  })
  keywords: string[];

  @ApiProperty({ example: 15 })
  totalKeywords: number;

  @ApiProperty({ example: 2450 })
  cleanedTextLength: number;
}
