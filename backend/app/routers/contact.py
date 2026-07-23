from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.models import ContactMessage
from ..schemas.schemas import ContactMessageCreate, ContactMessageOut
from ..services.auth import get_current_admin

router = APIRouter(prefix="/api/contact", tags=["contact"])


@router.post("/", response_model=ContactMessageOut)
def send_message(data: ContactMessageCreate, db: Session = Depends(get_db)):
    msg = ContactMessage(**data.model_dump())
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg


@router.get("/", response_model=list[ContactMessageOut])
def list_messages(db: Session = Depends(get_db), _=Depends(get_current_admin)):
    return db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()


@router.put("/{msg_id}/read", response_model=ContactMessageOut)
def mark_read(msg_id: int, db: Session = Depends(get_db), _=Depends(get_current_admin)):
    msg = db.query(ContactMessage).filter(ContactMessage.id == msg_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Mensaje no encontrado")
    msg.is_read = True
    db.commit()
    db.refresh(msg)
    return msg


@router.delete("/{msg_id}")
def delete_message(msg_id: int, db: Session = Depends(get_db), _=Depends(get_current_admin)):
    msg = db.query(ContactMessage).filter(ContactMessage.id == msg_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Mensaje no encontrado")
    db.delete(msg)
    db.commit()
    return {"message": "Mensaje eliminado"}
