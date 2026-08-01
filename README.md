# 🧠 VisionInspect AI

> AI-powered Image Analysis System using Computer Vision and Deep Learning

![Python](https://img.shields.io/badge/Python-3.14-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![YOLOv8](https://img.shields.io/badge/YOLOv8-Object%20Detection-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

# 📖 Project Overview

VisionInspect AI is an AI-powered computer vision application that analyzes uploaded images using multiple deep learning models.

The application automatically:

- Detects objects using YOLOv8
- Extracts text using EasyOCR
- Generates image captions using BLIP
- Creates an intelligent summary
- Generates downloadable PDF reports

The backend is built using FastAPI while the frontend is developed with React + TypeScript.

---

# ✨ Features

✅ Drag & Drop Image Upload

✅ Object Detection (YOLOv8)

✅ OCR Text Extraction (EasyOCR)

✅ Image Captioning (BLIP)

✅ AI Generated Summary

✅ PDF Report Generation

✅ Loading Animation

✅ Toast Notifications

✅ Responsive UI

✅ Health Check API

✅ Error Handling

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Backend

- FastAPI
- Python 3.14

## AI Models

- YOLOv8
- EasyOCR
- BLIP
- PyTorch

## Libraries

- ReportLab
- Pillow
- Uvicorn
- Python-dotenv

---

# 📂 Project Structure

```text
VisionInspect-AI/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── uploads/
│   │   └── reports/
│   │
│   └── models/
│       ├── yolo_detector.py
│       ├── ocr_reader.py
│       ├── caption_generator.py
│       ├── summary_generator.py
│       └── pdf_generator.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/VisionInspect-AI.git
```

```bash
cd VisionInspect-AI
```

---

# 🚀 Backend Setup

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Docs

```
http://127.0.0.1:8000/docs
```

Health Check

```
http://127.0.0.1:8000/health
```

---

# 💻 Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | / | Home API |
| GET | /health | Health Check |
| POST | /upload | Upload Image |
| GET | /download/{filename} | Download PDF Report |

---

# 📸 Screenshots

## Home Page

```
Add Screenshot Here
```

---

## Upload Page

```
Add Screenshot Here
```

---

## AI Results

```
Add Screenshot Here
```

---

## PDF Report

```
Add Screenshot Here
```

---

# 🔮 Future Improvements

- Face Detection
- Barcode Detection
- QR Code Detection
- Video Analysis
- Live Camera Detection
- Object Tracking
- Multi-language OCR
- Docker Deployment
- Cloud Deployment
- Database Integration
- User Authentication
- AI Chat Assistant

---

# 👩‍💻 Author

**Sweta Ghosh**

Frontend Developer | AI & Machine Learning Enthusiast

GitHub

```
https://github.com/YOUR_USERNAME
```

LinkedIn

```
https://linkedin.com/in/YOUR_PROFILE
```

Portfolio

```
https://YOUR_PORTFOLIO
```

---

# 📜 License

This project is licensed under the MIT License.