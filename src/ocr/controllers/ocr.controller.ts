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
import { OcrResponseDto } from '../dto/ocr-response.dto';
import { OcrService } from '../services/ocr.service';

@ApiTags('OCR')
@Controller('ocr')
export class OcrController {
  constructor(private readonly ocrService: OcrService) {}

  @Post('extract')
  @ApiOperation({ summary: 'Extract text from image resume (PNG, JPG, JPEG)' })
  @ApiConsumes('multipart/form-data')
  @ApiFileUpload('file')
  @ApiResponse({ status: 201, type: OcrResponseDto })
  @UseInterceptors(FileInterceptor('file'))
  async extractText(
    @UploadedFile(new FileValidationPipe()) file: Express.Multer.File,
  ): Promise<OcrResponseDto> {
    return this.ocrService.extractText(file);
  }
}
