from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base

from criminalrecognition.router import router as criminal_router
from videoanalytics.router import router as video_router
from trafficanalytics.router import router as traffic_router
from alertCenter.router import router as alert_router
from livemonitoring.router import router as live_router
from crowdMonitoring.router import router as crowd_router
from videoForensics.router import router as forensic_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SmartVision+ API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(criminal_router, prefix="/api/criminal", tags=["Criminal Recognition"])
app.include_router(video_router, prefix="/api/video", tags=["Video Analytics"])
app.include_router(traffic_router, prefix="/api/traffic", tags=["Traffic Analytics"])
app.include_router(alert_router, prefix="/api/alerts", tags=["Alerts"])
app.include_router(live_router, prefix="/api/live", tags=["Live Monitoring"])
app.include_router(crowd_router, prefix="/api/crowd", tags=["Crowd Monitoring"])
app.include_router(forensic_router, prefix="/api/forensics", tags=["Video Forensics"])

@app.get("/")
def root():
    return {"status": "SmartVision+ Backend Running"}