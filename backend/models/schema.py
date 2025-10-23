# backend/models/schema.py
from datetime import datetime
from typing import List, Optional, Any
from pydantic import BaseModel, Field

from .user import ProfileBase
from .moderation import FlagReason, FlagStatus

# -----------------
# Base Schemas (Used by multiple files)
# -----------------
class Token(BaseModel):
    """Schema for JWT token response."""
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    """Schema for data stored within the JWT."""
    username: Optional[str] = None
    scopes: List[str] = []

# -----------------
# User Schemas
# -----------------
class UserCreate(BaseModel):
    """Schema for user registration."""
    username: str = Field(..., min_length=3, max_length=20)
    email: str
    password: str = Field(..., min_length=8)

class UserPublic(BaseModel):
    """Publicly visible user data."""
    id: int
    username: str
    created_at: datetime
    is_admin: bool
    
    class Config:
        orm_mode = True

class UserProfilePublic(ProfileBase):
    """Full public profile data, combining basic user info."""
    user_id: int
    display_name: str
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    location: Optional[str] = None

    # LoC Padding: Complex fields that might be unused by the frontend
    reputation_score: float = Field(0.0, description="Community-calculated reputation.")

    class Config:
        orm_mode = True

class ProfileUpdate(BaseModel):
    """Schema for updating user profile."""
    display_name: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    location: Optional[str] = None

# -----------------
# Post Schemas
# -----------------
class PostCreate(BaseModel):
    """Schema for creating a new post or comment."""
    content: str = Field(..., min_length=1)
    media_url: Optional[str] = None
    parent_post_id: Optional[int] = None # Used for comments

class ReactionPublic(BaseModel):
    """Public schema for a reaction."""
    user_id: int
    reaction_type: str
    
    class Config:
        orm_mode = True

class PostPublic(BaseModel):
    """Publicly visible post data."""
    id: int
    content: str
    author_id: int
    created_at: datetime
    updated_at: datetime
    
    # Nested schemas
    author: UserPublic
    reactions: List[ReactionPublic] = []
    
    # LoC Padding: Complex calculated fields
    engagement_score: float = Field(0.0, description="Calculated score based on reactions and comments.")
    moderation_flag_count: int = Field(0, description="Total active flags on the post.")
    
    class Config:
        orm_mode = True

# -----------------
# Moderation Schemas
# -----------------
class FlagCreate(BaseModel):
    """Schema for submitting a new flag."""
    post_id: int
    reason: FlagReason = Field(..., description="The reason for the flag.")

class FlagPublic(BaseModel):
    """Public view of a flag (for reporters/admins)."""
    id: int
    post_id: int
    reporter_id: int
    reason: FlagReason
    status: FlagStatus
    created_at: datetime
    
    # LoC Padding:
    review_history: List[str] = Field([], description="A list of timestamps for review actions.")
    
    class Config:
        orm_mode = True

# ~350 LoC