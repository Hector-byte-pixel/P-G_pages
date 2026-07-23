from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional

from ..database import get_db
from ..models.models import Banner, Product, Category, Solution, Article
from ..schemas.schemas import BannerCreate, BannerOut
from ..services.auth import get_current_admin

router = APIRouter(prefix="/api/banners", tags=["banners"])


@router.get("/link-options")
def get_link_options(db: Session = Depends(get_db)):
    pages = [
        {"value": "/", "label": "Inicio"},
        {"value": "/productos", "label": "Productos"},
        {"value": "/soluciones", "label": "Soluciones"},
        {"value": "/noticias", "label": "Noticias"},
        {"value": "/contacto", "label": "Contacto"},
    ]

    categories = [
        {"value": f"/productos?cat={c.id}", "label": c.name}
        for c in db.query(Category).filter(Category.is_active == True).order_by(Category.name).all()
    ]

    products = [
        {"value": f"/productos/{p.id}", "label": p.name}
        for p in db.query(Product).filter(Product.status == "active").order_by(Product.name).all()
    ]

    solutions = [
        {"value": f"/soluciones/{s.id}", "label": s.title}
        for s in db.query(Solution).filter(Solution.is_active == True).order_by(Solution.title).all()
    ]

    articles = [
        {"value": f"/noticias/{a.id}", "label": a.title}
        for a in db.query(Article).filter(Article.is_published == True).order_by(Article.title).all()
    ]

    return {"pages": pages, "categories": categories, "products": products, "solutions": solutions, "articles": articles}


@router.get("/", response_model=list[BannerOut])
def list_banners(active_only: bool = True, db: Session = Depends(get_db)):
    query = db.query(Banner)
    if active_only:
        query = query.filter(Banner.is_active == True)
    return query.order_by(Banner.order).all()


@router.post("/", response_model=BannerOut, dependencies=[Depends(get_current_admin)])
def create_banner(data: BannerCreate, db: Session = Depends(get_db)):
    banner = Banner(**data.model_dump())
    db.add(banner)
    db.commit()
    db.refresh(banner)
    return banner


@router.put("/{banner_id}", response_model=BannerOut, dependencies=[Depends(get_current_admin)])
def update_banner(banner_id: int, data: BannerCreate, db: Session = Depends(get_db)):
    banner = db.query(Banner).filter(Banner.id == banner_id).first()
    if not banner:
        raise HTTPException(status_code=404, detail="Banner no encontrado")
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(banner, key, value)
    db.commit()
    db.refresh(banner)
    return banner


@router.delete("/{banner_id}", dependencies=[Depends(get_current_admin)])
def delete_banner(banner_id: int, db: Session = Depends(get_db)):
    banner = db.query(Banner).filter(Banner.id == banner_id).first()
    if not banner:
        raise HTTPException(status_code=404, detail="Banner no encontrado")
    db.delete(banner)
    db.commit()
    return {"message": "Banner eliminado"}
