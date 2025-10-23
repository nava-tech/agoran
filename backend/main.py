# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# Import routers
from routers import auth, users, posts

# -----------------
# App Initialization
# -----------------
app = FastAPI(
    title="The Agora Decentralized Social Network API",
    description="Backend for a community-governed social platform.",
    version="0.9.0",
)

# CORS configuration (essential for frontend communication)
origins = [
    "http://localhost:3000",  # Frontend running on standard port
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------
# Include Routers
# -----------------
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(users.router, prefix="/api/v1/users", tags=["Users"])
app.include_router(posts.router, prefix="/api/v1/posts", tags=["Posts"])

@app.get("/api/v1/healthcheck", tags=["System"])
def health_check():
    """Simple endpoint to verify the API is running."""
    return {"status": "ok", "service": "agora_backend"}

# Helper function to run the app (optional, usually run via uvicorn)
if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
# ~50 LoC