export interface UploadedFileRecord {
  fileId: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  uploadedAt: Date;
}

export interface UploadResult {
  fileId: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  message: string;
}
