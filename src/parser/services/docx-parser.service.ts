import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import * as mammoth from 'mammoth';
import { isDocxFile } from '../../common/utils/file-type.util';
import { ParserResult } from '../interfaces/parser-result.interface';

@Injectable()
export class DocxParserService {
  async parseDocx(file: Express.Multer.File): Promise<ParserResult> {
    if (!isDocxFile(file.mimetype, file.originalname)) {
      throw new BadRequestException('File must be a valid DOCX document');
    }

    try {
      const result = await mammoth.extractRawText({ buffer: file.buffer });
      const text = result.value?.trim() ?? '';

      return {
        text,
        fileType: 'docx',
        characterCount: text.length,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to parse DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
