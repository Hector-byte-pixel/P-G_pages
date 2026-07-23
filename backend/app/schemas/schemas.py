from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional
from ..models.models import UserRole, ProductStatus


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None


class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    role: UserRole = UserRole.EDITOR


class UserOut(BaseModel):
    id: int
    username: str
    email: str
    role: UserRole
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class CategoryCreate(BaseModel):
    name: str
    name_en: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    description_en: Optional[str] = None
    image_url: Optional[str] = None
    parent_id: Optional[int] = None
    order: int = 0
    is_active: bool = True


class CategoryOut(BaseModel):
    id: int
    name: str
    name_en: Optional[str]
    slug: str
    description: Optional[str]
    description_en: Optional[str]
    image_url: Optional[str]
    parent_id: Optional[int]
    order: int
    is_active: bool

    class Config:
        from_attributes = True


class ProductCreate(BaseModel):
    name: str
    name_en: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    description_en: Optional[str] = None
    features: Optional[str] = None
    specifications: Optional[str] = None
    image_url: Optional[str] = None
    images: Optional[str] = None
    category_id: Optional[int] = None
    price: float = 0.0
    discount_price: Optional[float] = None
    promo_label: Optional[str] = None
    status: ProductStatus = ProductStatus.DRAFT
    is_featured: bool = False
    order: int = 0


class ProductOut(BaseModel):
    id: int
    name: str
    name_en: Optional[str]
    slug: str
    description: Optional[str]
    description_en: Optional[str]
    features: Optional[str]
    specifications: Optional[str]
    image_url: Optional[str]
    images: Optional[str]
    category_id: Optional[int]
    category: Optional[CategoryOut] = None
    price: float
    discount_price: Optional[float] = None
    promo_label: Optional[str] = None
    status: ProductStatus
    is_featured: bool
    order: int
    created_at: datetime

    class Config:
        from_attributes = True


class SolutionCreate(BaseModel):
    title: str
    title_en: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    description_en: Optional[str] = None
    content: Optional[str] = None
    content_en: Optional[str] = None
    image_url: Optional[str] = None
    icon: Optional[str] = None
    order: int = 0
    is_active: bool = True


class SolutionOut(BaseModel):
    id: int
    title: str
    title_en: Optional[str]
    slug: str
    description: Optional[str]
    description_en: Optional[str]
    content: Optional[str]
    content_en: Optional[str]
    image_url: Optional[str]
    icon: Optional[str]
    order: int
    is_active: bool

    class Config:
        from_attributes = True


class ArticleCreate(BaseModel):
    title: str
    title_en: Optional[str] = None
    slug: Optional[str] = None
    summary: Optional[str] = None
    summary_en: Optional[str] = None
    content: Optional[str] = None
    content_en: Optional[str] = None
    image_url: Optional[str] = None
    type: str = "news"
    is_published: bool = False
    is_featured: bool = False


class ArticleOut(BaseModel):
    id: int
    title: str
    title_en: Optional[str]
    slug: str
    summary: Optional[str]
    summary_en: Optional[str]
    content: Optional[str]
    content_en: Optional[str]
    image_url: Optional[str]
    type: str
    is_published: bool
    is_featured: bool
    created_at: datetime

    class Config:
        from_attributes = True


class BannerCreate(BaseModel):
    title: Optional[str] = None
    title_en: Optional[str] = None
    subtitle: Optional[str] = None
    subtitle_en: Optional[str] = None
    image_url: Optional[str] = None
    link_url: Optional[str] = None
    order: int = 0
    is_active: bool = True


class BannerOut(BaseModel):
    id: int
    title: Optional[str]
    title_en: Optional[str]
    subtitle: Optional[str]
    subtitle_en: Optional[str]
    image_url: Optional[str]
    link_url: Optional[str]
    order: int
    is_active: bool

    class Config:
        from_attributes = True


class ContactMessageCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    country: Optional[str] = None
    message: str


class ContactMessageOut(BaseModel):
    id: int
    name: str
    email: str
    phone: Optional[str]
    company: Optional[str]
    country: Optional[str]
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


class PageViewOut(BaseModel):
    id: int
    path: str
    country: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class AnalyticsSummary(BaseModel):
    total_views: int
    views_today: int
    views_this_week: int
    popular_pages: list[dict]
    countries: list[dict]
    daily_views: list[dict]


class SiteConfigCreate(BaseModel):
    value: str
    description: Optional[str] = None


class SiteConfigOut(BaseModel):
    id: int
    key: str
    value: str
    description: Optional[str]

    class Config:
        from_attributes = True


class DashboardStats(BaseModel):
    total_products: int
    total_articles: int
    total_categories: int
    total_messages: int
    unread_messages: int
    total_page_views: int
