import {
  BadRequestException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { mkdir, unlink, writeFile } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { UPLOAD_TEMP_DIR } from '../../common/constants/file.constants';
import { isAllowedResumeFile } from '../../common/utils/file-type.util';
import {
  UploadResult,
  UploadedFileRecord,
} from '../interfaces/uploaded-file.interface';

@Injectable()
export class UploadService implements OnModuleInit {
  private readonly fileRegistry = new Map<string, UploadedFileRecord>();

  async onModuleInit(): Promise<void> {
    await mkdir(UPLOAD_TEMP_DIR, { recursive: true });
  }

  async uploadResume(file: Express.Multer.File): Promise<UploadResult> {
    if (!isAllowedResumeFile(file.mimetype, file.originalname)) {
      throw new BadRequestException(
        'Invalid file type. Allowed types: PDF, DOCX, PNG, JPG, JPEG',
      );
    }

    const fileId = uuidv4();
    const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storedFileName = `${fileId}-${sanitizedName}`;
    const filePath = join(UPLOAD_TEMP_DIR, storedFileName);

    await writeFile(filePath, file.buffer);

    const record: UploadedFileRecord = {
      fileId,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      path: filePath,
      uploadedAt: new Date(),
    };

    this.fileRegistry.set(fileId, record);

    return {
      fileId: record.fileId,
      originalName: record.originalName,
      mimeType: record.mimeType,
      size: record.size,
      path: record.path,
      message: 'File uploaded successfully',
    };
  }

  getUploadedFile(fileId: string): UploadedFileRecord {
    const record = this.fileRegistry.get(fileId);
    if (!record) {
      throw new NotFoundException(`Uploaded file with id ${fileId} not found`);
    }
    return record;
  }

  async deleteUploadedFile(fileId: string): Promise<void> {
    const record = this.getUploadedFile(fileId);
    try {
      await unlink(record.path);
    } catch {
      // File may already be removed from disk
    }
    this.fileRegistry.delete(fileId);
  }
}
