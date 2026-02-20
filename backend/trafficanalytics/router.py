from fastapi import APIRouter

router = APIRouter()

@router.get("/stats")
def traffic_stats():
    return {
        "cars": 124,
        "bikes": 87,
        "trucks": 22,
        "buses": 15
    }