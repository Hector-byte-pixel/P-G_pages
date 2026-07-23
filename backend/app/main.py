from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .config import get_settings
from .database import engine
from .models.models import Base
from .routers import auth, products, categories, solutions, articles, banners, contact, analytics, uploads, site_config

settings = get_settings()

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.APP_NAME, version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(products.router)
app.include_router(categories.router)
app.include_router(solutions.router)
app.include_router(articles.router)
app.include_router(banners.router)
app.include_router(contact.router)
app.include_router(analytics.router)
app.include_router(uploads.router)
app.include_router(site_config.router)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "app": settings.APP_NAME}
