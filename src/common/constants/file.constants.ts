export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_RESUME_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'image/jpg',
] as const;

export const ALLOWED_RESUME_EXTENSIONS = [
  '.pdf',
  '.docx',
  '.png',
  '.jpg',
  '.jpeg',
] as const;

export const ALLOWED_PARSER_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export const ALLOWED_OCR_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
] as const;

export const UPLOAD_TEMP_DIR = 'uploads/temp';

export type AllowedResumeMimeType = (typeof ALLOWED_RESUME_MIME_TYPES)[number];
