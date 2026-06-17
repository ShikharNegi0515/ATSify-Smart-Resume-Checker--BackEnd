import {
  Body,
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
import { ApiFileUploadWithFields } from '../../common/decorators/api-file.decorator';
import { FileValidationPipe } from '../../common/pipes/file-validation.pipe';
import { AtsAnalysisDto } from '../dto/ats-analysis.dto';
import { AtsReportDto } from '../dto/ats-report.dto';
import { AnalysisService } from '../services/analysis.service';

@ApiTags('Analysis')
@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Post('ats')
  @ApiOperation({
    summary: 'Run complete ATS analysis workflow on a resume against a job description',
  })
  @ApiConsumes('multipart/form-data')
  @ApiFileUploadWithFields('file', {
    jobDescription: {
      type: 'string',
      example:
        'We are looking for a React developer with AWS, Docker, and TypeScript experience.',
      description: 'Job description to compare the resume against',
    },
  })
  @ApiResponse({ status: 201, type: AtsReportDto })
  @UseInterceptors(FileInterceptor('file'))
  async analyzeAts(
    @UploadedFile(new FileValidationPipe()) file: Express.Multer.File,
    @Body() body: AtsAnalysisDto,
  ): Promise<AtsReportDto> {
    return this.analysisService.analyzeAts(file, body.jobDescription);
  }
}
