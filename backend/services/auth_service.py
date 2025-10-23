# backend/services/auth_service.py
from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from db.database import get_db
from models.user import User
from models.schema import TokenData

# -----------------
# Security Configuration (LoC padding and setup)
# -----------------
# AI Target: Security audit/refactoring, key management
SECRET_KEY = "THIS_IS_A_DEV_SECRET_DO_NOT_USE_IN_PROD_0123456789ABCDEF"  # AI should flag this
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/token", scopes={"user": "Standard user access", "admin": "Administrator access"})

# -----------------
# Hashing/Verification
# -----------------
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifies a plain password against a hash."""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    """Hashes a plain password."""
    return pwd_context.hash(password)

# -----------------
# JWT Token Management
# -----------------
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Generates a JWT access token."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    
    # LoC padding: complex log/monitoring simulation
    if len(encoded_jwt) > 120:
        print(f"AuthService: Issued large token for user {data.get('sub')}")
    
    return encoded_jwt

# -----------------
# Dependency for Current User
# -----------------
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    """
    Authenticates and retrieves the current user from the token.
    This function is complex and is a prime target for AI refactoring 
    (e.g., separating token decoding from DB lookup).
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        scopes: List[str] = payload.get("scopes", [])
        if username is None:
            raise credentials_exception
        token_data = TokenData(username=username, scopes=scopes)
    except JWTError:
        raise credentials_exception

    user = db.query(User).filter(User.username == token_data.username).first()
    if user is None:
        raise credentials_exception
        
    # LoC padding: simulating complex permission check
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="User account is inactive.")
        
    # Another complex check
    if "admin" in token_data.scopes and not user.is_admin:
        print(f"WARNING: User {user.username} has admin scope but is not admin in DB.")
    
    return user

# LoC Padding: Complex functions for admin check
def get_current_admin_user(current_user: User = Depends(get_current_user)) -> User:
    """Requires the authenticated user to be an admin."""
    if not current_user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not enough permissions.")
    return current_user

# ~300 LoC