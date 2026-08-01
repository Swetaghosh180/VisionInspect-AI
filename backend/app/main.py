import os
import logging
from pathlib import Path

from dotenv import load_dotenv

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from models.yolo_detector import YOLODetector
from models.caption_generator import BLIPCaptionGenerator
from models.ocr_reader import OCRReader
from models.summary_generator import SummaryGenerator
from models.pdf_generator import PDFGenerator


# ==========================================================
# Load Environment Variables
# ==========================================================

load_dotenv()

HOST = os.getenv("HOST", "127.0.0.1")
PORT = int(os.getenv("PORT", "8000"))

UPLOAD_FOLDER = os.getenv("UPLOAD_DIR", "app/uploads")
REPORT_FOLDER = os.getenv("REPORT_DIR", "app/reports")

YOLO_MODEL = os.getenv("YOLO_MODEL", "yolov8n.pt")
BLIP_MODEL = os.getenv(
    "BLIP_MODEL",
    "Salesforce/blip-image-captioning-base",
)

OCR_LANG = os.getenv("OCR_LANG", "en")

MAX_FILE_SIZE = int(
    os.getenv("MAX_FILE_SIZE", "10485760")
)

ALLOWED_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
}


# ==========================================================
# Logging
# ==========================================================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

logger = logging.getLogger(__name__)


# ==========================================================
# Create Required Folders
# ==========================================================

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(REPORT_FOLDER, exist_ok=True)


# ==========================================================
# FastAPI
# ==========================================================

app = FastAPI(
    title="VisionInspect AI",
    version="1.0.0",
    description="AI Image Analyzer Backend",
)


# ==========================================================
# CORS
# ==========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================================
# Load AI Models
# ==========================================================

logger.info("Loading YOLO...")
detector = YOLODetector()

logger.info("Loading BLIP...")
caption_model = BLIPCaptionGenerator()

logger.info("Loading EasyOCR...")
ocr_model = OCRReader()

logger.info("Loading Summary Generator...")
summary_model = SummaryGenerator()

logger.info("Loading PDF Generator...")
pdf_generator = PDFGenerator()

logger.info("All AI Models Loaded Successfully.")


# ==========================================================
# Home Route
# ==========================================================

@app.get("/")
async def home():

    return {
        "status": "success",
        "message": "VisionInspect AI Backend Running"
    }
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "server": "VisionInspect AI",
        "version": "1.0.0"
    }


# ==========================================================
# Upload Route
# ==========================================================

@app.post("/upload")
async def upload_image(
    file: UploadFile = File(...)
):

    # -----------------------------
    # Validate File Extension
    # -----------------------------

    extension = Path(file.filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:

        raise HTTPException(
            status_code=415,
            detail="Only JPG, JPEG, PNG and WEBP files are allowed.",
        )

    # -----------------------------
    # Validate File Size
    # -----------------------------

    contents = await file.read()

    if len(contents) > MAX_FILE_SIZE:

        raise HTTPException(
            status_code=413,
            detail="File size exceeds 10 MB.",
        )

    # -----------------------------
    # Save Uploaded Image
    # -----------------------------

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename,
    )

    with open(file_path, "wb") as f:
        f.write(contents)

    logger.info(f"Uploaded: {file.filename}")

    # -----------------------------
    # Object Detection
    # -----------------------------

    try:
        detected_objects = detector.detect_objects(file_path)

    except Exception as e:

        logger.exception(e)

        raise HTTPException(
            status_code=500,
            detail=f"YOLO Detection Failed: {e}",
        )

    # -----------------------------
    # Caption Generation
    # -----------------------------

    try:
        caption = caption_model.generate_caption(file_path)

    except Exception as e:

        logger.exception(e)

        raise HTTPException(
            status_code=500,
            detail=f"Caption Generation Failed: {e}",
        )

    # -----------------------------
    # OCR
    # -----------------------------

    try:
        extracted_text = ocr_model.extract_text(file_path)

    except Exception as e:

        logger.exception(e)

        raise HTTPException(
            status_code=500,
            detail=f"OCR Failed: {e}",
        )

    # -----------------------------
    # Summary
    # -----------------------------

    try:

        summary = summary_model.generate_summary(
            detected_objects,
            caption,
            extracted_text,
        )

    except Exception as e:

        logger.exception(e)

        raise HTTPException(
            status_code=500,
            detail=f"Summary Generation Failed: {e}",
        )

    # -----------------------------
    # PDF Report
    # -----------------------------

    pdf_name = Path(file.filename).stem + ".pdf"

    pdf_path = os.path.join(
        REPORT_FOLDER,
        pdf_name,
    )

    try:

        pdf_generator.generate(
            filename=file.filename,
            objects=detected_objects,
            caption=caption,
            text=extracted_text,
            summary=summary,
            output_path=pdf_path,
        )

    except Exception as e:

        logger.exception(e)

        raise HTTPException(
            status_code=500,
            detail=f"PDF Generation Failed: {e}",
        )

    logger.info("Analysis Completed Successfully.")

    return {

        "filename": file.filename,

        "objects": detected_objects,

        "caption": caption,

        "text": extracted_text,

        "summary": summary,

        "report": pdf_name,
    }


# ==========================================================
# Download Report
# ==========================================================

@app.get("/download/{filename}")
async def download_report(filename: str):

    report_path = os.path.join(
        REPORT_FOLDER,
        filename,
    )

    if not os.path.exists(report_path):

        raise HTTPException(
            status_code=404,
            detail="Report not found.",
        )

    return FileResponse(
        path=report_path,
        media_type="application/pdf",
        filename=filename,
    )