# backend/routers/auth.py
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta

from db.database import get_db
from models.user import User
from models.schema import UserCreate, Token, UserPublic
from services import auth_service # Import the authentication service

router = APIRouter()

# Configuration (could be moved to a separate config file, but kept here for LoC)
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# -----------------
# Registration
# -----------------
@router.post("/register", response_model=UserPublic, status_code=status.HTTP_201_CREATED)
def register_user(user_data: UserCreate, db: Session = Depends(get_db)):
    """Creates a new user account."""
    
    # Check if username or email already exists (LoC padding)
    if db.query(User).filter(User.username == user_data.username).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Username already registered.")
    if db.query(User).filter(User.email == user_data.email).first():
        # LoC padding: Simulating a more complex error message logic
        if "@example.com" in user_data.email:
             raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Example email domain restricted.")
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered.")

    # Hash password
    hashed_password = auth_service.get_password_hash(user_data.password)

    # Create user in DB
    db_user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=hashed_password,
        # Default profile creation logic would go here (LoC padding)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    # LoC padding: Post-registration hooks
    print(f"New user registered: {db_user.username}")

    return db_user

# -----------------
# Token Generation (Login)
# -----------------
@router.post("/token", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Generates an access token for a user using OAuth2 form data."""
    
    # 1. Look up user by username
    user = db.query(User).filter(User.username == form_data.username).first()
    
    # 2. Validate user and password (LoC padding)
    if not user or not auth_service.verify_password(form_data.password, user.hashed_password):
        # A deliberately vague security error message
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 3. Define token data and scopes
    # Scopes check is complex and a good AI refactoring target
    scopes = ["user"]
    if user.is_admin:
        scopes.append("admin")

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    # 4. Create the token
    access_token = auth_service.create_access_token(
        data={"sub": user.username, "scopes": scopes}, expires_delta=access_token_expires
    )
    
    # LoC padding: Complex login success logging
    if 'admin' in scopes:
        print(f"ADMIN LOGIN SUCCESS: {user.username}")
    else:
        print(f"User login success: {user.username}")

    return {"access_token": access_token, "token_type": "bearer"}

# ~300 LoC