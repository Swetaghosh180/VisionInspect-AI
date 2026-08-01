export interface DetectedObject {
    name: string;
    confidence: number;
}

export interface UploadResponse {
    filename: string;
    objects: DetectedObject[];
    caption: string;
    text: string;
    summary: string;
    report: string;
}