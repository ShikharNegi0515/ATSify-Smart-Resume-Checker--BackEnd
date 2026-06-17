import { Injectable } from '@nestjs/common';
import { isDocxFile, isPdfFile } from '../../common/utils/file-type.util';
import { ParserResult } from '../interfaces/parser-result.interface';
import { DocxParserService } from './docx-parser.service';
import { PdfParserService } from './pdf-parser.service';

@Injectable()
export class ParserService {
  constructor(
    private readonly pdfParserService: PdfParserService,
    private readonly docxParserService: DocxParserService,
  ) {}

  async parseFile(file: Express.Multer.File): Promise<ParserResult> {
    if (isPdfFile(file.mimetype, file.originalname)) {
      return this.pdfParserService.parsePdf(file);
    }

    if (isDocxFile(file.mimetype, file.originalname)) {
      return this.docxParserService.parseDocx(file);
    }

    return this.pdfParserService.parsePdf(file);
  }
}
