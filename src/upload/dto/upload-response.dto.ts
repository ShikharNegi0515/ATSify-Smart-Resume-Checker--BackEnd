import { ApiProperty } from '@nestjs/swagger';

export class UploadResponseDto {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' })
  fileId: string;

  @ApiProperty({ example: 'john-doe-resume.pdf' })
  originalName: string;

  @ApiProperty({ example: 'application/pdf' })
  mimeType: string;

  @ApiProperty({ example: 245760 })
  size: number;

  @ApiProperty({ example: 'uploads/temp/a1b2c3d4-resume.pdf' })
  path: string;

  @ApiProperty({ example: 'File uploaded successfully' })
  message: string;
}
