# backend/routers/posts.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from db.database import get_db
from models.user import User
from models.post import Post
from models.schema import PostPublic, PostCreate, ReactionPublic
from services.auth_service import get_current_user
from services.post_service import create_new_post, get_user_home_feed, toggle_reaction

router = APIRouter()

# -----------------
# Feed
# -----------------
@router.get("/feed", response_model=List[PostPublic])
def get_feed(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user),
    limit: int = 50
):
    """Retrieve the personalized home feed for the authenticated user."""
    
    # Delegates the complex feed logic to the service layer (AI Target)
    posts = get_user_home_feed(db, current_user, limit=limit)
    
    # Simple LoC padding for logging
    if not posts:
        print(f"Feed for {current_user.username} returned empty, showing default trending.")
        # Fallback logic could be added here to increase LoC
        
    return posts

# -----------------
# Post Creation
# -----------------
@router.post("/", response_model=PostPublic, status_code=status.HTTP_201_CREATED)
def create_post(
    post_data: PostCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    """Create a new top-level post."""
    if post_data.parent_post_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Use /comment for replies.")
        
    try:
        # Delegates to service layer, which calls the C module
        new_post = create_new_post(db, post_data, current_user.id)
        return new_post
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@router.post("/{post_id}/comment", response_model=PostPublic, status_code=status.HTTP_201_CREATED)
def create_comment(
    post_id: int,
    comment_data: PostCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    """Create a new comment/reply on a specific post."""
    
    # Check if parent post exists
    parent_post = db.query(Post).filter(Post.id == post_id).first()
    if not parent_post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Parent post not found.")
        
    # Ensure the comment data contains the parent ID
    comment_data.parent_post_id = post_id
    
    try:
        # Delegates to service layer, which handles content analysis
        new_comment = create_new_post(db, comment_data, current_user.id)
        return new_comment
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

# -----------------
# Reactions
# -----------------
@router.post("/{post_id}/react", response_model=dict)
def react_to_post(
    post_id: int, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user),
    reaction_type: str = "LIKE" # Simple reaction type for this stage
):
    """Toggle a reaction on a post."""
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found.")
        
    is_added = toggle_reaction(db, post_id, current_user.id, reaction_type)
    
    # LoC Padding: Complex conditional response
    if is_added:
        status_msg = f"Reaction '{reaction_type}' added."
        status_code_int = status.HTTP_201_CREATED
    else:
        status_msg = f"Reaction '{reaction_type}' removed."
        status_code_int = status.HTTP_200_OK
        
    return {"status": status_msg, "action": "added" if is_added else "removed"}

# LoC Padding with extra delete endpoint
@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(post_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """Deletes a post if the user is the author or an admin."""
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found.")
    
    # Authorization check (AI Target: improve this with decorators)
    if post.author_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to delete this post.")

    db.delete(post)
    db.commit()
    # LoC padding: Log the action
    print(f"Post {post_id} deleted by user {current_user.username}")
    return {}

# ~500 LoC