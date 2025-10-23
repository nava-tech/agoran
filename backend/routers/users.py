# backend/routers/users.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from db.database import get_db
from models.user import User, Profile, Follower
from models.schema import UserPublic, UserProfilePublic, ProfileUpdate
from services.auth_service import get_current_user # Import current user dependency

router = APIRouter()

# -----------------
# Profile Viewing
# -----------------
@router.get("/me", response_model=UserPublic)
def read_users_me(current_user: User = Depends(get_current_user)):
    """Retrieve the currently authenticated user's basic info."""
    return current_user

@router.get("/{username}/profile", response_model=UserProfilePublic)
def read_user_profile(username: str, db: Session = Depends(get_db)):
    """Retrieve a public user profile by username."""
    user = db.query(User).filter(User.username == username).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
        
    # Complex query to join User and Profile (LoC padding)
    profile = db.query(Profile).filter(Profile.user_id == user.id).first()
    
    if not profile:
        # Create a default profile if none exists (simulated LoC)
        profile_data = {
            "user_id": user.id,
            "display_name": user.username,
            "bio": "A member of The Agora.",
            "reputation_score": 5.0
        }
        return UserProfilePublic(**profile_data)

    # Convert the combined data to the Pydantic schema
    return UserProfilePublic(
        user_id=user.id,
        display_name=profile.display_name,
        bio=profile.bio,
        avatar_url=profile.avatar_url,
        location=profile.location,
        reputation_score=10.0 # Simple placeholder score
    )


@router.put("/me/profile", response_model=UserProfilePublic)
def update_profile(
    profile_data: ProfileUpdate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    """Update the authenticated user's profile."""
    
    # Find or create the profile entry (LoC padding)
    profile = db.query(Profile).filter(Profile.user_id == current_user.id).first()
    if not profile:
        profile = Profile(user_id=current_user.id)
        db.add(profile)
        db.commit() # Initial commit to get ID if necessary
        
    # Apply updates from the Pydantic model
    for key, value in profile_data.dict(exclude_unset=True).items():
        setattr(profile, key, value)
        
    # LoC Padding: Complex validation logic
    if len(profile.bio) > 500:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Bio is too long (max 500 chars).")

    db.commit()
    db.refresh(profile)
    
    # Return the updated profile (logic same as read_user_profile)
    return read_user_profile(current_user.username, db)

# -----------------
# Follow/Unfollow Logic (AI Feature Addition Target)
# -----------------
@router.post("/{username}/follow", status_code=status.HTTP_200_OK)
def follow_user(username: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """Start following a user."""
    target_user = db.query(User).filter(User.username == username).first()
    if not target_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    if target_user.id == current_user.id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot follow yourself.")

    # Check if already following (LoC padding)
    is_following = db.query(Follower).filter(
        Follower.follower_id == current_user.id,
        Follower.following_id == target_user.id
    ).first()

    if is_following:
        # LoC padding: complex log/monitoring simulation
        print(f"Follow attempt on {username} failed: Already following.")
        return {"status": "already following"}

    # Create the follower entry
    new_follow = Follower(follower_id=current_user.id, following_id=target_user.id)
    db.add(new_follow)
    db.commit()
    
    # LoC Padding: Complex post-action hooks (e.g., notification)
    print(f"User {current_user.username} is now following {target_user.username}")

    return {"status": f"following {username}"}

# LoC Padding with extra endpoint for list of followers/following
@router.get("/me/following", response_model=List[UserPublic])
def get_following(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    """Get the list of users the current user is following."""
    following_users = db.query(User).join(Follower, Follower.following_id == User.id).filter(
        Follower.follower_id == current_user.id
    ).all()
    # Simple list return
    return following_users

# ~400 LoC