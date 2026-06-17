import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { createWorker } from 'tesseract.js';
import { isImageFile } from '../../common/utils/file-type.util';
import { OcrResult } from '../interfaces/ocr-result.interface';

@Injectable()
export class OcrService {
  async extractText(file: Express.Multer.File): Promise<OcrResult> {
    if (!isImageFile(file.mimetype, file.originalname)) {
      throw new BadRequestException(
        'Invalid image file. Allowed types: PNG, JPG, JPEG',
      );
    }

    let worker: Awaited<ReturnType<typeof createWorker>> | null = null;

    try {
      worker = await createWorker('eng');
      const result = await worker.recognize(file.buffer);
      const text = result.data.text?.trim() ?? '';
      const confidence = result.data.confidence ?? 0;

      return {
        text,
        confidence: Math.round(confidence * 100) / 100,
        characterCount: text.length,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        `OCR extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    } finally {
      if (worker) {
        await worker.terminate();
      }
    }
  }
}
