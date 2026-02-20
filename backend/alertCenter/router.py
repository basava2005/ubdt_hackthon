from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_alerts():
    return [
        {"type": "Criminal Match", "priority": "High"},
        {"type": "Crowd Overload", "priority": "Medium"}
    ]