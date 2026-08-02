export interface DetectedObject {
  name: string;
  confidence: number;
}

export interface AnalysisResult {
  filename: string;

  objects: DetectedObject[];

  text: string[];

  caption: string;

  summary: string;

  pdf_url: string;

  report: string;

  image_width: number;

  image_height: number;

  image_size: number;

  processing_time: number;
}