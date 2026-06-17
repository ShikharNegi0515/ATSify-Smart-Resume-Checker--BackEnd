import {
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { MAX_FILE_SIZE_BYTES } from '../constants/file.constants';

@Injectable()
export class FileValidationPipe implements PipeTransform<Express.Multer.File> {
  transform(file: Express.Multer.File): Express.Multer.File {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new BadRequestException(
        `File size exceeds the maximum limit of ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB`,
      );
    }

    return file;
  }
}
