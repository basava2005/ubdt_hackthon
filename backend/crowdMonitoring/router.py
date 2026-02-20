from fastapi import APIRouter

router = APIRouter()

@router.get("/zones")
def crowd_zones():
    return [
        {"zone": "Metro Station", "density": "High"},
        {"zone": "City Mall", "density": "Medium"}
    ]