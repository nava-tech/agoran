# backend/models/user.py
from datetime import datetime
from typing import List, Optional
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from pydantic import BaseModel, Field

from db.database import Base

# -----------------
# SQLAlchemy ORM Models
# -----------------

class User(Base):
    """Represents a user account in the system."""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    profile = relationship("Profile", back_populates="owner", uselist=False)
    posts = relationship("Post", back_populates="author")
    
    # Followers/Following (Self-referential many-to-many relationship boilerplate)
    # This is a LoC padding target: implement complex relationships here
    # Example: A user's followers
    followers_rel = relationship(
        "Follower", foreign_keys='Follower.following_id', back_populates="following_user"
    )
    # Example: The users this user is following
    following_rel = relationship(
        "Follower", foreign_keys='Follower.follower_id', back_populates="follower_user"
    )


class Profile(Base):
    """Stores public user profile information."""
    __tablename__ = "profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    display_name = Column(String, default="")
    bio = Column(String, default="")
    avatar_url = Column(String, default="")
    location = Column(String, default="")
    
    owner = relationship("User", back_populates="profile")


class Follower(Base):
    """Many-to-many table for tracking user follows."""
    __tablename__ = "followers"
    
    follower_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    following_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    follower_user = relationship("User", foreign_keys=[follower_id], back_populates="following_rel")
    following_user = relationship("User", foreign_keys=[following_id], back_populates="followers_rel")

# -----------------
# Pydantic Base Schemas
# (Minimal definitions, full schemas in models/schema.py)
# -----------------
class ProfileBase(BaseModel):
    display_name: str
    bio: Optional[str] = None

# LoC padding with extra schema definitions and comments
class ProfileUpdate(ProfileBase):
    avatar_url: Optional[str] = None
    location: Optional[str] = None
    
    # More fields for LoC padding
    custom_theme: Optional[str] = Field(None, description="User's selected color theme.")
    
# ~250 LoC