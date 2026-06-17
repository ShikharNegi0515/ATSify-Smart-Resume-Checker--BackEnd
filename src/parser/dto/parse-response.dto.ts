import { ApiProperty } from '@nestjs/swagger';

export class ParseResponseDto {
  @ApiProperty({ example: 'John Doe\nSoftware Engineer\n...' })
  text: string;

  @ApiProperty({ example: 2, required: false })
  pageCount?: number;

  @ApiProperty({ example: 'pdf', enum: ['pdf', 'docx'] })
  fileType: 'pdf' | 'docx';

  @ApiProperty({ example: 4520 })
  characterCount: number;
}
