import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ExtractKeywordsDto } from '../dto/extract-keywords.dto';
import { KeywordResponseDto } from '../dto/keyword-response.dto';
import { KeywordExtractorService } from '../services/keyword-extractor.service';

@ApiTags('Keyword Extractor')
@Controller('keywords')
export class KeywordExtractorController {
  constructor(
    private readonly keywordExtractorService: KeywordExtractorService,
  ) {}

  @Post('extract')
  @ApiOperation({
    summary: 'Clean text, remove stop words, and extract keywords',
  })
  @ApiResponse({ status: 201, type: KeywordResponseDto })
  extractKeywords(
    @Body() dto: ExtractKeywordsDto,
  ): KeywordResponseDto {
    return this.keywordExtractorService.extractKeywords(dto.text);
  }
}
