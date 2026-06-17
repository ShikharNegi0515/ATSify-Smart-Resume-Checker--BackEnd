import { Module } from '@nestjs/common';
import { ParserController } from './controllers/parser.controller';
import { DocxParserService } from './services/docx-parser.service';
import { ParserService } from './services/parser.service';
import { PdfParserService } from './services/pdf-parser.service';

@Module({
  controllers: [ParserController],
  providers: [PdfParserService, DocxParserService, ParserService],
  exports: [ParserService, PdfParserService, DocxParserService],
})
export class ParserModule {}
