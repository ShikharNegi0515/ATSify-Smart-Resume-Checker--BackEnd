import {
  ALLOWED_OCR_MIME_TYPES,
  ALLOWED_PARSER_MIME_TYPES,
  ALLOWED_RESUME_EXTENSIONS,
  ALLOWED_RESUME_MIME_TYPES,
} from '../constants/file.constants';

export function getFileExtension(filename: string): string {
  const dotIndex = filename.lastIndexOf('.');
  if (dotIndex === -1) {
    return '';
  }
  return filename.slice(dotIndex).toLowerCase();
}

export function isAllowedResumeFile(
  mimetype: string,
  filename: string,
): boolean {
  const extension = getFileExtension(filename);
  return (
    (ALLOWED_RESUME_MIME_TYPES as readonly string[]).includes(mimetype) &&
    (ALLOWED_RESUME_EXTENSIONS as readonly string[]).includes(extension)
  );
}

export function isPdfFile(mimetype: string, filename: string): boolean {
  return (
    mimetype === 'application/pdf' && getFileExtension(filename) === '.pdf'
  );
}

export function isDocxFile(mimetype: string, filename: string): boolean {
  return (
    mimetype ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' &&
    getFileExtension(filename) === '.docx'
  );
}

export function isImageFile(mimetype: string, filename: string): boolean {
  const extension = getFileExtension(filename);
  return (
    (ALLOWED_OCR_MIME_TYPES as readonly string[]).includes(mimetype) &&
    ['.png', '.jpg', '.jpeg'].includes(extension)
  );
}

export function isParserSupportedFile(
  mimetype: string,
  filename: string,
): boolean {
  return (
    (ALLOWED_PARSER_MIME_TYPES as readonly string[]).includes(mimetype) &&
    (isPdfFile(mimetype, filename) || isDocxFile(mimetype, filename))
  );
}
