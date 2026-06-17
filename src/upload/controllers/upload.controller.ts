import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ApiFileUpload } from '../../common/decorators/api-file.decorator';
import { FileValidationPipe } from '../../common/pipes/file-validation.pipe';
import { UploadResponseDto } from '../dto/upload-response.dto';
import { UploadService } from '../services/upload.service';

@ApiTags('Upload')
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('resume')
  @ApiOperation({ summary: 'Upload a resume file (PDF, DOCX, PNG, JPG, JPEG)' })
  @ApiConsumes('multipart/form-data')
  @ApiFileUpload('file')
  @ApiResponse({ status: 201, type: UploadResponseDto })
  @ApiResponse({ status: 400, description: 'Invalid file type or size' })
  @UseInterceptors(FileInterceptor('file'))
  async uploadResume(
    @UploadedFile(new FileValidationPipe()) file: Express.Multer.File,
  ): Promise<UploadResponseDto> {
    return this.uploadService.uploadResume(file);
  }
}
