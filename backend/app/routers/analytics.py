from fastapi import APIRouter, Depends, Request, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta, timezone

from ..database import get_db
from ..models.models import PageView, Product, Article, Category, ContactMessage
from ..schemas.schemas import PageViewOut, AnalyticsSummary, DashboardStats

router = APIRouter(prefix="/api/analytics", tags=["analytics"])


@router.post("/track")
def track_page_view(request: Request, path: str, db: Session = Depends(get_db)):
    client_ip = request.client.host if request.client else "unknown"
    pv = PageView(
        path=path,
        ip_address=client_ip,
        user_agent=request.headers.get("user-agent", ""),
        referrer=request.headers.get("referer", ""),
    )
    db.add(pv)
    db.commit()
    return {"status": "ok"}


@router.get("/summary", response_model=AnalyticsSummary)
def get_analytics_summary(db: Session = Depends(get_db)):
    now = datetime.now(timezone.utc)
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    week_start = now - timedelta(days=now.weekday())
    week_start = week_start.replace(hour=0, minute=0, second=0, microsecond=0)

    total_views = db.query(PageView).count()
    views_today = db.query(PageView).filter(PageView.created_at >= today_start).count()
    views_this_week = db.query(PageView).filter(PageView.created_at >= week_start).count()

    popular_pages = (
        db.query(PageView.path, func.count(PageView.id).label("count"))
        .group_by(PageView.path)
        .order_by(func.count(PageView.id).desc())
        .limit(10)
        .all()
    )

    countries = (
        db.query(PageView.country, func.count(PageView.id).label("count"))
        .filter(PageView.country.isnot(None))
        .group_by(PageView.country)
        .order_by(func.count(PageView.id).desc())
        .limit(10)
        .all()
    )

    daily_views = (
        db.query(func.date(PageView.created_at).label("date"), func.count(PageView.id).label("count"))
        .filter(PageView.created_at >= week_start)
        .group_by(func.date(PageView.created_at))
        .order_by("date")
        .all()
    )

    return AnalyticsSummary(
        total_views=total_views,
        views_today=views_today,
        views_this_week=views_this_week,
        popular_pages=[{"path": p[0], "count": p[1]} for p in popular_pages],
        countries=[{"country": c[0], "count": c[1]} for c in countries],
        daily_views=[{"date": str(d[0]), "count": d[1]} for d in daily_views],
    )


@router.get("/dashboard", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    return DashboardStats(
        total_products=db.query(Product).count(),
        total_articles=db.query(Article).count(),
        total_categories=db.query(Category).count(),
        total_messages=db.query(ContactMessage).count(),
        unread_messages=db.query(ContactMessage).filter(ContactMessage.is_read == False).count(),
        total_page_views=db.query(PageView).count(),
    )
