export interface ParserResult {
  text: string;
  pageCount?: number;
  fileType: 'pdf' | 'docx';
  characterCount: number;
}
