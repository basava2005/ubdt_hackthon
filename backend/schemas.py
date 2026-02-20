from pydantic import BaseModel

class SuspectBase(BaseModel):
    name: str
    case_id: str
    priority: str

class SuspectResponse(SuspectBase):
    id: int
    image_path: str

    class Config:
        orm_mode = True