from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.models import SiteConfig
from ..schemas.schemas import SiteConfigCreate, SiteConfigOut
from ..services.auth import get_current_admin

router = APIRouter(prefix="/api/site-config", tags=["site-config"])


@router.get("/{key}")
def get_config(key: str, db: Session = Depends(get_db)):
    config = db.query(SiteConfig).filter(SiteConfig.key == key).first()
    if not config:
        return {"key": key, "value": "", "description": ""}
    return {"key": config.key, "value": config.value, "description": config.description or ""}


@router.get("/", response_model=list[SiteConfigOut])
def list_configs(db: Session = Depends(get_db), _=Depends(get_current_admin)):
    return db.query(SiteConfig).order_by(SiteConfig.key).all()


@router.put("/{key}")
def update_config(key: str, data: SiteConfigCreate, db: Session = Depends(get_db), _=Depends(get_current_admin)):
    config = db.query(SiteConfig).filter(SiteConfig.key == key).first()
    if config:
        config.value = data.value
        config.description = data.description
    else:
        config = SiteConfig(key=key, value=data.value, description=data.description)
        db.add(config)
    db.commit()
    db.refresh(config)
    return {"key": config.key, "value": config.value, "description": config.description}
