export interface DetectedObject {
    name: string;
    confidence: number;
}

export interface AnalysisResult {
    filename: string;
    objects: DetectedObject[];
    caption: string;
    text: string[];
    summary: string;
    report: string;
    processingTime?: number;
    imageWidth?: number;
    imageHeight?: number;
    imageSize?: number;
}

export type LoadingStep =
    | "uploading"
    | "detecting"
    | "ocr"
    | "caption"
    | "summary"
    | "pdf"
    | null;
