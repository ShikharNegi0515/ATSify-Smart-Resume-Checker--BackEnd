import { ApiProperty } from '@nestjs/swagger';

export class OcrResponseDto {
  @ApiProperty({ example: 'John Doe\nSoftware Engineer\n...' })
  text: string;

  @ApiProperty({ example: 87.5, description: 'OCR confidence score (0-100)' })
  confidence: number;

  @ApiProperty({ example: 3200 })
  characterCount: number;
}
