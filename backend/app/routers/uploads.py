import os
import uuid
from fastapi import APIRouter, Depends, UploadFile, File
from fastapi.responses import FileResponse

from ..config import get_settings
from ..services.auth import get_current_admin

router = APIRouter(prefix="/api/uploads", tags=["uploads"])
settings = get_settings()


@router.post("/")
async def upload_file(file: UploadFile = File(...), _=Depends(get_current_admin)):
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    ext = file.filename.rsplit(".", 1)[-1] if "." in file.filename else "bin"
    filename = f"{uuid.uuid4().hex}.{ext}"
    filepath = os.path.join(settings.UPLOAD_DIR, filename)

    content = await file.read()
    with open(filepath, "wb") as f:
        f.write(content)

    return {"url": f"/api/uploads/{filename}", "filename": filename}


@router.get("/{filename}")
async def get_file(filename: str):
    filepath = os.path.join(settings.UPLOAD_DIR, filename)
    if not os.path.exists(filepath):
        from fastapi.responses import JSONResponse
        return JSONResponse({"error": "Archivo no encontrado"}, status_code=404)
    return FileResponse(filepath)
