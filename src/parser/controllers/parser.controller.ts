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
import { ParseResponseDto } from '../dto/parse-response.dto';
import { DocxParserService } from '../services/docx-parser.service';
import { PdfParserService } from '../services/pdf-parser.service';

@ApiTags('Parser')
@Controller('parser')
export class ParserController {
  constructor(
    private readonly pdfParserService: PdfParserService,
    private readonly docxParserService: DocxParserService,
  ) {}

  @Post('pdf')
  @ApiOperation({ summary: 'Parse a PDF file and extract raw text' })
  @ApiConsumes('multipart/form-data')
  @ApiFileUpload('file')
  @ApiResponse({ status: 201, type: ParseResponseDto })
  @UseInterceptors(FileInterceptor('file'))
  async parsePdf(
    @UploadedFile(new FileValidationPipe()) file: Express.Multer.File,
  ): Promise<ParseResponseDto> {
    return this.pdfParserService.parsePdf(file);
  }

  @Post('docx')
  @ApiOperation({ summary: 'Parse a DOCX file and extract raw text' })
  @ApiConsumes('multipart/form-data')
  @ApiFileUpload('file')
  @ApiResponse({ status: 201, type: ParseResponseDto })
  @UseInterceptors(FileInterceptor('file'))
  async parseDocx(
    @UploadedFile(new FileValidationPipe()) file: Express.Multer.File,
  ): Promise<ParseResponseDto> {
    return this.docxParserService.parseDocx(file);
  }
}
