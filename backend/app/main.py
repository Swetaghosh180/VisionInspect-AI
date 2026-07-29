from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from utils.pdf_generator import PDFGenerator
import shutil
import os

# Import AI Models
from models.yolo_detector import YOLODetector
from models.caption_generator import BLIPCaptionGenerator
from models.ocr_reader import OCRReader
from models.summary_generator import SummaryGenerator

# Create FastAPI app
app = FastAPI(title="VisionInspect AI")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Upload folder
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load AI models only once
print("Loading YOLO model...")
detector = YOLODetector()
print("YOLO loaded successfully!")

print("Loading BLIP model...")
caption_model = BLIPCaptionGenerator()
print("BLIP loaded successfully!")

print("Loading EasyOCR model...")
ocr_model = OCRReader()
print("EasyOCR loaded successfully!")

summary_model = SummaryGenerator()
pdf_generator = PDFGenerator()

REPORT_FOLDER = "reports"

os.makedirs(REPORT_FOLDER, exist_ok=True)

@app.get("/")
def home():
    return {
        "message": "VisionInspect AI Backend Running"
    }


@app.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    # Save uploaded image
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # YOLO Object Detection
    detected_objects = detector.detect_objects(file_path)

    # Image Captioning
  
    caption = BLIPCaptionGenerator().generate_caption(file_path)

    # OCR
    text = ocr_model.extract_text(file_path)

    # AI Summary
    
    summary = summary_model.generate_summary(
        detected_objects,
        caption,
        text
    )
    report_path = os.path.join(
    REPORT_FOLDER,
    file.filename.split(".")[0] + ".pdf"
    )

    pdf_generator.generate(
    file.filename,
    detected_objects,
    caption,
    text,
    summary,
    report_path
    )

    # Return API response
    return {
    "filename": file.filename,
    "objects": detected_objects,
    "caption": caption,
    "text": text,
    "summary": summary,
    "report": report_path
}