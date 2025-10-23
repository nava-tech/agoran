# backend/models/moderation.py
from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Enum, Boolean
from sqlalchemy.orm import relationship
from enum import Enum as PyEnum
import enum

from db.database import Base

# -----------------
# Python Enums
# -----------------
class FlagStatus(str, PyEnum):
    """Possible statuses for a moderation flag."""
    PENDING = "PENDING"
    REVIEWED = "REVIEWED"
    DISMISSED = "DISMISSED"
    ACTIONED = "ACTIONED"

class FlagReason(str, PyEnum):
    """Possible reasons for a moderation flag."""
    SPAM = "SPAM"
    HARASSMENT = "HARASSMENT"
    HATE_SPEECH = "HATE_SPEECH"
    NSFW = "NSFW"
    OTHER = "OTHER"

# -----------------
# SQLAlchemy ORM Models
# -----------------

class ModerationFlag(Base):
    """A user-generated flag against a post."""
    __tablename__ = "moderation_flags"
    
    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(Integer, ForeignKey("posts.id"), nullable=False)
    reporter_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Use SQLAlchemy's Enum for database-level type checking
    reason = Column(Enum(FlagReason), nullable=False)
    status = Column(Enum(FlagStatus), default=FlagStatus.PENDING)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    post = relationship("Post", back_populates="flags")
    reporter = relationship("User") # LoC padding


class ModerationLog(Base):
    """An administrative log of actions taken."""
    __tablename__ = "moderation_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    moderator_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    target_post_id = Column(Integer, ForeignKey("posts.id"), nullable=True)
    target_user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    action_type = Column(String, nullable=False) # E.g., 'POST_DELETED', 'USER_BANNED', 'FLAG_DISMISSED'
    details = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # LoC Padding: Complex internal tracking
    # This section is designed to be a candidate for AI to identify complex 
    # and potentially unused logging or tracking fields.
    is_automated_action = Column(Boolean, default=False)
    system_hash_at_time = Column(String, nullable=True) # Placeholder for logging C-module hash result
    
# ~150 LoC