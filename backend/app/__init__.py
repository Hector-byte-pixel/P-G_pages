import os
os.makedirs(os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads"), exist_ok=True)

from .models.models import Base
from .database import engine, SessionLocal, get_db
