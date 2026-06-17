import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PDFParse } from 'pdf-parse';
import { isPdfFile } from '../../common/utils/file-type.util';
import { ParserResult } from '../interfaces/parser-result.interface';

@Injectable()
export class PdfParserService {
  async parsePdf(file: Express.Multer.File): Promise<ParserResult> {
    if (!isPdfFile(file.mimetype, file.originalname)) {
      throw new BadRequestException('File must be a valid PDF document');
    }

    try {
      const parser = new PDFParse({ data: file.buffer });
      const result = await parser.getText();
      const text = result.text?.trim() ?? '';

      return {
        text,
        pageCount: result.pages?.length ?? 0,
        fileType: 'pdf',
        characterCount: text.length,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
