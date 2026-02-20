from fastapi import APIRouter

router = APIRouter()

@router.get("/cameras")
def get_cameras():
    return [
        {"id": 1, "location": "Main Street", "status": "Online"},
        {"id": 2, "location": "Airport Road", "status": "Offline"}
    ]