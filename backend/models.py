from sqlalchemy import Column, Integer, String
from database import Base

class Suspect(Base):
    __tablename__ = "suspects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    case_id = Column(String)
    priority = Column(String)
    image_path = Column(String)