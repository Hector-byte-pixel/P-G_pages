from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey, Enum as SQLEnum, Float
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
import enum

from ..database import Base


class UserRole(str, enum.Enum):
    ADMIN = "admin"
    EDITOR = "editor"


class ProductStatus(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    DRAFT = "draft"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, index=True, nullable=False)
    email = Column(String(200), unique=True, index=True, nullable=False)
    hashed_password = Column(String(300), nullable=False)
    role = Column(SQLEnum(UserRole), default=UserRole.EDITOR)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    name_en = Column(String(200))
    slug = Column(String(200), unique=True, index=True)
    description = Column(Text)
    description_en = Column(Text)
    image_url = Column(String(500))
    parent_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    parent = relationship("Category", remote_side=[id], backref="children")
    products = relationship("Product", back_populates="category")


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(300), nullable=False)
    name_en = Column(String(300))
    slug = Column(String(300), unique=True, index=True)
    description = Column(Text)
    description_en = Column(Text)
    features = Column(Text)
    specifications = Column(Text)
    image_url = Column(String(500))
    images = Column(Text)
    category_id = Column(Integer, ForeignKey("categories.id"))
    price = Column(Float, default=0.0)
    discount_price = Column(Float, nullable=True)
    promo_label = Column(String(50), nullable=True)
    status = Column(SQLEnum(ProductStatus), default=ProductStatus.DRAFT)
    is_featured = Column(Boolean, default=False)
    order = Column(Integer, default=0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    category = relationship("Category", back_populates="products")


class Solution(Base):
    __tablename__ = "solutions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(300), nullable=False)
    title_en = Column(String(300))
    slug = Column(String(300), unique=True, index=True)
    description = Column(Text)
    description_en = Column(Text)
    content = Column(Text)
    content_en = Column(Text)
    image_url = Column(String(500))
    icon = Column(String(200))
    order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class Article(Base):
    __tablename__ = "articles"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(300), nullable=False)
    title_en = Column(String(300))
    slug = Column(String(300), unique=True, index=True)
    summary = Column(Text)
    summary_en = Column(Text)
    content = Column(Text)
    content_en = Column(Text)
    image_url = Column(String(500))
    type = Column(String(50), default="news")  # news, case, blog
    is_published = Column(Boolean, default=False)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))


class Banner(Base):
    __tablename__ = "banners"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(300))
    title_en = Column(String(300))
    subtitle = Column(String(500))
    subtitle_en = Column(String(500))
    image_url = Column(String(500))
    link_url = Column(String(500))
    order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    email = Column(String(200), nullable=False)
    phone = Column(String(100))
    company = Column(String(200))
    country = Column(String(100))
    message = Column(Text, nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class PageView(Base):
    __tablename__ = "page_views"

    id = Column(Integer, primary_key=True, index=True)
    path = Column(String(500), index=True)
    ip_address = Column(String(50))
    user_agent = Column(String(500))
    referrer = Column(String(500))
    country = Column(String(100))
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class SiteConfig(Base):
    __tablename__ = "site_config"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(100), unique=True, index=True, nullable=False)
    value = Column(Text)
    description = Column(String(300))
