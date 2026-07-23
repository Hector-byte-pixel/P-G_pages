from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional

from ..database import get_db
from ..models.models import Article
from ..schemas.schemas import ArticleCreate, ArticleOut
from ..services.auth import get_current_admin

router = APIRouter(prefix="/api/articles", tags=["articles"])


@router.get("/", response_model=list[ArticleOut])
def list_articles(
    type: Optional[str] = None,
    published_only: bool = True,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
):
    query = db.query(Article)
    if type:
        query = query.filter(Article.type == type)
    if published_only:
        query = query.filter(Article.is_published == True)
    if search:
        query = query.filter(Article.title.ilike(f"%{search}%"))
    return query.order_by(Article.created_at.desc()).offset(skip).limit(limit).all()


@router.get("/{article_id}", response_model=ArticleOut)
def get_article(article_id: int, db: Session = Depends(get_db)):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Artículo no encontrado")
    return article


@router.post("/", response_model=ArticleOut, dependencies=[Depends(get_current_admin)])
def create_article(data: ArticleCreate, db: Session = Depends(get_db)):
    slug = data.slug or data.title.lower().replace(" ", "-")[:200]
    article = Article(**data.model_dump(exclude={"slug"}), slug=slug)
    db.add(article)
    db.commit()
    db.refresh(article)
    return article


@router.put("/{article_id}", response_model=ArticleOut, dependencies=[Depends(get_current_admin)])
def update_article(article_id: int, data: ArticleCreate, db: Session = Depends(get_db)):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Artículo no encontrado")
    for key, value in data.model_dump(exclude_unset=True).items():
        if key != "slug":
            setattr(article, key, value)
    db.commit()
    db.refresh(article)
    return article


@router.delete("/{article_id}", dependencies=[Depends(get_current_admin)])
def delete_article(article_id: int, db: Session = Depends(get_db)):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Artículo no encontrado")
    db.delete(article)
    db.commit()
    return {"message": "Artículo eliminado"}
