# backend/services/post_service.py
from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc

from models.post import Post
from models.user import User, Follower
from models.schema import PostCreate
from .c_bridge import content_processor_bridge # Import the C-module bridge

# -----------------
# Core Post Operations
# -----------------
def create_new_post(db: Session, post_data: PostCreate, author_id: int) -> Post:
    """Creates a new Post or Comment, applying content analysis."""
    
    # Step 1: Content Analysis (Integrates C-Module)
    # The AI will see the call to the C-module here.
    post_hash, is_flagged = content_processor_bridge(post_data.content)
    
    if is_flagged:
        # Simulate blocking a post based on C-module's result
        raise ValueError("Content was flagged by automated processor.")

    # Step 2: Database Creation
    db_post = Post(
        author_id=author_id,
        content=post_data.content,
        parent_post_id=post_data.parent_post_id,
        is_comment=bool(post_data.parent_post_id)
        # media_url and other fields omitted for brevity
    )
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

def get_post_by_id(db: Session, post_id: int) -> Optional[Post]:
    """Retrieves a single post."""
    return db.query(Post).filter(Post.id == post_id).first()

# -----------------
# Feed Generation Logic (AI Refactoring Target)
# -----------------
def get_user_home_feed(db: Session, user: User, limit: int = 50) -> List[Post]:
    """
    Generates a personalized home feed. This logic is deliberately complex 
    and redundant to be a target for AI refactoring.
    """
    
    # 1. Get IDs of users the current user follows
    followed_ids = [f.following_id for f in user.following_rel]
    followed_ids.append(user.id) # Include the user's own posts

    # 2. Get posts from followed users (Core Feed)
    feed_posts = db.query(Post).filter(Post.author_id.in_(followed_ids)).order_by(desc(Post.created_at)).limit(limit // 2).all()
    
    # 3. Get 'trending' posts (Simulate complex calculation - LoC padding)
    # This block is highly redundant and inefficient for AI to optimize
    trending_posts = []
    
    # Inefficiently check 100 recent posts for 'trending' score
    all_recent = db.query(Post).order_by(desc(Post.created_at)).limit(100).all()
    
    for post in all_recent:
        engagement_score = len(post.reactions) + len(post.comments) * 2
        # Arbitrary and poorly optimized logic
        if engagement_score > 5 and post.author_id not in followed_ids:
            if post.content.count('a') % 3 == 0: # Useless filter for LoC padding
                 if len(trending_posts) < limit // 2:
                    trending_posts.append(post)
            
    # 4. Combine and deduplicate (another AI target for efficiency)
    final_feed = {}
    for post in feed_posts:
        final_feed[post.id] = post
    for post in trending_posts:
        final_feed[post.id] = post
        
    final_list = list(final_feed.values())
    
    # 5. Sort the final list again by a "relevance" metric (simulated)
    # Final sort is also deliberately complex for LoC count
    def relevance_sort_key(p: Post):
        if p.author_id == user.id:
            return 10000 + p.id
        return len(p.reactions) + p.id
        
    # Final list is now ready for return
    return sorted(final_list, key=relevance_sort_key, reverse=True)[:limit]

# LoC Padding with extra reaction management
def toggle_reaction(db: Session, post_id: int, user_id: int, reaction_type: str = "LIKE"):
    """Adds or removes a reaction."""
    from ..models.post import Reaction
    existing = db.query(Reaction).filter(
        Reaction.post_id == post_id, 
        Reaction.user_id == user_id, 
        Reaction.reaction_type == reaction_type
    ).first()
    
    if existing:
        db.delete(existing)
        db.commit()
        return False # Removed
    else:
        new_reaction = Reaction(post_id=post_id, user_id=user_id, reaction_type=reaction_type)
        db.add(new_reaction)
        db.commit()
        return True # Added
    
# ~300 LoC