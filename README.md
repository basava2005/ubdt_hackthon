# SmartVision+ AI Surveillance

SmartVision+ is an end‑to‑end smart city surveillance platform for the **UBDT hackathon**. It combines a modern React dashboard with an AI backend (FastAPI + ONNX models like ArcFace and YOLO) to provide:

- Criminal face registration and recognition
- Video analytics with object / threat detection
- Traffic intelligence and vehicle counting
- Suspicious activity and crowd monitoring
- Alert center and live camera monitoring
- Video forensics and enhancement

---

## 1. Project Structure

```text
vision-smart-sight-main/
  backend/
    alertCenter/
    criminalrecognition/
    crowdMonitoring/
    dashboard/
    livemonitoring/
    suspiciousActivity/
    trafficanalytics/
    videoanalytics/
    videoForensics/
    common/          # shared AI utilities (ArcFace, YOLO, etc.)
    models/          # .onnx model files
    main.py          # FastAPI app entrypoint

  src/
    components/      # UI components (shadcn-ui, custom cards, charts)
    data/mockData.ts # default empty mocks (can be replaced by API calls)
    pages/           # Dashboard, CriminalRecognition, VideoAnalytics, etc.
    App.tsx, main.tsx

  public/, index.html, vite.config.ts, etc.
```

---

## 2. Technology Stack

**Frontend**
- Vite + React + TypeScript
- Tailwind CSS
- shadcn-ui component primitives
- framer-motion for animations
- lucide-react icons
- recharts for analytics charts

**Backend**
- Python 3
- FastAPI
- ONNX Runtime (for running models like ArcFace, YOLO)
- Pillow, NumPy for image preprocessing

The backend is organized **by feature**, each folder exposing its own FastAPI router.

---

## 3. Features

### 3.1 Criminal Recognition
- Register new suspects with face images, name, case ID, priority and location.
- Encodes faces using an **ArcFace ONNX** model and stores embeddings.
- Frontend page: `src/pages/CriminalRecognition.tsx`.
- Backend router: `backend/criminalrecognition/router.py`.

Example endpoints:
- `POST /api/criminal-recognition/suspects` – register & encode face (multipart form with image).
- `GET  /api/criminal-recognition/suspects` – list registered suspects.

### 3.2 Video Analytics
- Upload CCTV images/frames for AI analysis.
- Uses a **YOLO ONNX** model to count humans, vehicles, weapons, suspicious activity, and accidents.
- Frontend: `src/pages/VideoAnalytics.tsx`.
- Backend: `backend/videoanalytics/router.py`.

Key endpoint:
- `POST /api/video-analytics/analyze-image` – returns detection counts and a risk level.

### 3.3 Traffic Intelligence
- Vehicle counting and classification over time.
- Frontend visualizes hourly counts using bar and pie charts.
- Backend: `backend/trafficanalytics/router.py` → `GET /api/traffic-analytics/data`.

### 3.4 Suspicious Activity
- AI‑detected anomalies and incidents.
- Frontend: `src/pages/SuspiciousActivity.tsx`.
- Backend: `backend/suspiciousActivity/router.py` → `GET /api/suspicious-activity/activities`.

### 3.5 Alert Center
- Central place for all alerts (criminal, suspicious, traffic, crowd).
- Frontend: `src/pages/AlertCenter.tsx`.
- Backend: `backend/alertCenter/router.py` → `GET /api/alerts`.

### 3.6 Live Monitoring
- Live camera grid with search and layouts.
- Frontend: `src/pages/LiveMonitoring.tsx`.
- Backend: `backend/livemonitoring/router.py` → `GET /api/live-monitoring/cameras`.

### 3.7 Crowd Monitoring
- Crowd density and risk levels per zone.
- Backend: `backend/crowdMonitoring/router.py` → `GET /api/crowd-monitoring/zones`.

### 3.8 Video Forensics
- AI‑powered video enhancement pipeline (super resolution, deblurring, etc. – currently stubbed).
- Frontend: `src/pages/VideoForensics.tsx`.
- Backend: `backend/videoForensics/router.py` → `POST /api/video-forensics/enhance`.

---

## 4. Getting Started

### 4.1 Prerequisites

- Node.js (v18+ recommended)
- Python 3.10+
- Git

On Windows you may also want a virtual environment for Python.

### 4.2 Clone and install

```bash
# clone
git clone <YOUR_GIT_URL>
cd vision-smart-sight-main

# install frontend deps
npm install
```

### 4.3 Run the frontend

```bash
npm run dev
```

By default Vite serves on `http://localhost:5173`.

### 4.4 Setup and run the backend

From the `backend` folder:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn[standard] onnxruntime pillow numpy
```

Place your model files in:

- `backend/models/arcface.onnx`
- `backend/models/yolo.onnx`

Then start the API server:

```bash
uvicorn main:app --reload
```

The backend runs at `http://127.0.0.1:8000`.

---

## 5. Frontend ↔ Backend Integration

The React pages were initially wired to `mockData.ts`. To use real data:

1. Replace usages of `mock*` arrays (alerts, cameras, criminals, traffic, etc.) with `fetch` calls to the backend endpoints.
2. For file uploads (criminal faces, video analytics, video forensics), use `FormData` and `fetch`/`axios` with `multipart/form-data`.
3. Keep the routes aligned with the prefixes configured in `backend/main.py` (for example `/api/criminal-recognition/suspects`).

This separation keeps the UI nice and responsive while delegating all heavy AI work to the Python backend.

---

## 6. Roadmap / Ideas

- Persist data in a database (PostgreSQL / SQLite) instead of in‑memory lists.
- WebSocket support for real‑time alerts and camera statuses.
- Better matching logic for face recognition using cosine similarity.
- Batch processing pipelines for large video files.
- Model monitoring (latency, accuracy, drift) dashboards.

Feel free to adapt this project structure and APIs to your specific hackathon requirements.

