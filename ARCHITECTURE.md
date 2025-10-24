# The Agora - Architecture Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Installation Guide](#installation-guide)
5. [Backend Architecture](#backend-architecture)
6. [Frontend Architecture](#frontend-architecture)
7. [API Documentation](#api-documentation)
8. [Database Schema](#database-schema)
9. [Development Workflow](#development-workflow)

---

## Project Overview

**The Agora** is a decentralized social network platform designed for community-governed discussions. The platform features:

- User authentication and authorization (JWT-based)
- Post creation with content moderation
- Social interactions (reactions, comments)
- User profiles and following system
- Admin dashboard for moderation
- Real-time feed generation

**Version:** 0.9.0
**Status:** Beta

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│                   http://localhost:3000                      │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Pages   │  │Components│  │ Context  │  │  Types   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/CORS
                            │ (Axios)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend (FastAPI)                          │
│                   http://localhost:8000                      │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Routers  │  │ Services │  │  Models  │  │ Database │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                      │                                       │
│                      ▼                                       │
│              ┌──────────────┐                               │
│              │  C-Bridge    │  (Content Processing)         │
│              │  (Optional)  │                               │
│              └──────────────┘                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │   SQLite DB   │
                    │  (agora.db)   │
                    └───────────────┘
```

---

## Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Python | 3.13+ | Core language |
| FastAPI | 0.119.1 | Web framework |
| Uvicorn | 0.38.0 | ASGI server |
| SQLAlchemy | 2.0.44 | ORM |
| SQLite | 3.x | Database (development) |
| Pydantic | 2.12.3 | Data validation |
| python-jose | 3.5.0 | JWT handling |
| passlib | 1.7.4 | Password hashing |
| bcrypt | 4.1.3 | Encryption |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| TypeScript | 4.8.4 | Type safety |
| React Router | 6.4.2 | Client-side routing |
| Axios | 1.1.3 | HTTP client |
| Tailwind CSS | (via CDN) | Styling |
| jwt-decode | 3.1.2 | Token parsing |
| date-fns | 4.1.0 | Date formatting |

---

## Installation Guide

### Prerequisites
- **Python**: 3.13 or higher
- **Node.js**: 16.x or higher
- **npm**: 8.x or higher
- **Git**: For version control

### Backend Setup

#### 1. Navigate to Backend Directory
```bash
cd backend
```

#### 2. Create Virtual Environment
```bash
python3 -m venv venv
```

#### 3. Activate Virtual Environment
```bash
# macOS/Linux
source venv/bin/activate

# Windows
venv\Scripts\activate
```

#### 4. Install Python Dependencies

**Core Dependencies:**
```bash
pip install fastapi==0.119.1
pip install uvicorn==0.38.0
pip install sqlalchemy==2.0.44
pip install pydantic==2.12.3
pip install python-jose==3.5.0
pip install python-multipart==0.0.20
pip install 'passlib[bcrypt]'
pip install bcrypt==4.1.3
```

**Complete Dependencies List:**
```
annotated-types==0.7.0
anyio==4.11.0
asgiref==3.10.0
bcrypt==4.1.3
cffi==2.0.0
click==8.3.0
ecdsa==0.19.1
fastapi==0.119.1
greenlet==3.2.4
h11==0.16.0
idna==3.11
passlib==1.7.4
pyasn1==0.6.1
pycparser==2.23
pydantic==2.12.3
pydantic_core==2.41.4
python-jose==3.5.0
python-multipart==0.0.20
rsa==4.9.1
six==1.17.0
sniffio==1.3.1
SQLAlchemy==2.0.44
sqlparse==0.5.3
starlette==0.48.0
typing-inspection==0.4.2
typing_extensions==4.15.0
uvicorn==0.38.0
```

#### 5. Initialize Database
```bash
python3 init_db.py
```

This creates the SQLite database (`agora.db`) and all required tables.

#### 6. Run Backend Server
```bash
# Option 1: Using uvicorn directly
uvicorn main:app --reload

# Option 2: Using python
python3 main.py
```

Backend will be available at: **http://localhost:8000**
API Documentation: **http://localhost:8000/docs**

---

### Frontend Setup

#### 1. Navigate to Frontend Directory
```bash
cd frontend
```

#### 2. Install Node Dependencies
```bash
npm install
```

**Package.json Dependencies:**
```json
{
  "dependencies": {
    "@types/node": "^16.11.7",
    "@types/react": "^18.0.21",
    "@types/react-dom": "^18.0.6",
    "axios": "^1.1.3",
    "date-fns": "^4.1.0",
    "jwt-decode": "^3.1.2",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.4.2",
    "react-scripts": "5.0.1",
    "typescript": "^4.8.4",
    "web-vitals": "^2.1.4"
  }
}
```

#### 3. Run Frontend Development Server
```bash
npm start
```

Frontend will be available at: **http://localhost:3000**

#### 4. Build for Production
```bash
npm run build
```

---

## Backend Architecture

### Project Structure
```
backend/
├── main.py                 # FastAPI application entry point
├── init_db.py             # Database initialization script
├── routers/               # API route handlers
│   ├── auth.py           # Authentication endpoints
│   ├── users.py          # User management endpoints
│   └── posts.py          # Post/feed endpoints
├── services/              # Business logic layer
│   ├── auth_service.py   # Authentication logic
│   ├── post_service.py   # Post creation/feed logic
│   └── c_bridge.py       # C module integration (optional)
├── models/                # Database models and schemas
│   ├── user.py           # User, Profile, Follower models
│   ├── post.py           # Post, Reaction models
│   ├── moderation.py     # Flag, ContentLog models
│   └── schema.py         # Pydantic schemas
├── db/                    # Database configuration
│   └── database.py       # SQLAlchemy setup
└── venv/                  # Virtual environment (not in git)
```

### Key Components

#### 1. **Main Application (`main.py`)**
- FastAPI app initialization
- CORS middleware configuration
- Router registration
- Health check endpoint

```python
app = FastAPI(
    title="The Agora Decentralized Social Network API",
    version="0.9.0"
)

# CORS for frontend
origins = ["http://localhost:3000", "http://127.0.0.1:3000"]
app.add_middleware(CORSMiddleware, allow_origins=origins, ...)

# API routes
app.include_router(auth.router, prefix="/api/v1/auth")
app.include_router(users.router, prefix="/api/v1/users")
app.include_router(posts.router, prefix="/api/v1/posts")
```

#### 2. **Database Layer (`db/database.py`)**
- SQLAlchemy engine and session management
- Dependency injection for database sessions
- Table creation utilities

```python
SQLITE_DATABASE_URL = "sqlite:///./agora.db"
engine = create_engine(SQLITE_DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()
```

#### 3. **Authentication Service (`services/auth_service.py`)**
- JWT token generation and validation
- Password hashing with bcrypt
- User authentication middleware

**Features:**
- OAuth2 password bearer flow
- 30-minute token expiration
- Secure password hashing (bcrypt)

#### 4. **Post Service (`services/post_service.py`)**
- Post creation with content analysis
- Feed generation algorithm
- Reaction management

**Content Processing Flow:**
```
User submits post → Content analysis (C-bridge) →
Flagging check → Database storage → Return to user
```

#### 5. **C-Bridge (`services/c_bridge.py`)**
- Optional C module integration for content processing
- Mock fallback when C module unavailable
- Returns: `(content_hash: str, is_flagged: bool)`

---

## Frontend Architecture

### Project Structure
```
frontend/
├── public/
│   └── index.html         # HTML entry point
├── src/
│   ├── index.tsx          # React entry point
│   ├── App.tsx            # Main app component
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── PostDetailPage.tsx
│   │   ├── SettingsPage.tsx
│   │   ├── MessagesPage.tsx (BETA)
│   │   ├── CommunityRulesPage.tsx
│   │   ├── AdminDashboardPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── components/        # Reusable components
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── posts/
│   │   │   ├── CreatePostForm.tsx
│   │   │   └── PostItem.tsx
│   │   └── common/
│   │       └── PrivateRoute.tsx
│   ├── context/           # React Context
│   │   └── AuthContext.tsx
│   ├── types/             # TypeScript types
│   │   └── models.ts
│   └── tsconfig.json      # TypeScript config
└── package.json           # Dependencies
```

### Key Components

#### 1. **App Component (`App.tsx`)**
- Main routing configuration
- Authentication state management
- Layout structure (Header + Sidebar + Content)

**Routes:**
- `/` - Home feed (private)
- `/login` - Login page (public)
- `/register` - Registration page (public)
- `/profile/:username` - User profile (private)
- `/post/:postId` - Post detail (private)
- `/settings` - Settings page (private)
- `/messages` - Messages (private, BETA)
- `/community` - Community rules (private)
- `/admin` - Admin dashboard (admin only)

#### 2. **Auth Context (`context/AuthContext.tsx`)**
- Global authentication state
- JWT token management (localStorage)
- Axios instance with auth headers
- Login/logout/register functions

**Provides:**
```typescript
{
  isAuthenticated: boolean,
  user: UserPublic | null,
  login: (username, password) => Promise<void>,
  logout: () => void,
  api: AxiosInstance
}
```

#### 3. **Private Route (`components/common/PrivateRoute.tsx`)**
- Route protection wrapper
- Redirects unauthenticated users to login
- Used for all protected pages

#### 4. **Post Components**
- **CreatePostForm**: Post/comment creation with validation
- **PostItem**: Individual post display with reactions
- Character limit: 500 characters
- Real-time validation and error handling

---

## API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Authentication Endpoints

#### POST `/auth/register`
Register a new user.

**Request Body:**
```json
{
  "username": "string (3-20 chars)",
  "email": "string",
  "password": "string (min 8 chars)"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "username": "string",
  "created_at": "2025-10-23T...",
  "is_admin": false
}
```

**Errors:**
- `409 Conflict` - Username or email already exists
- `400 Bad Request` - Validation error

#### POST `/auth/login`
Login with username and password.

**Request Body:** (Form data)
```
username: string
password: string
```

**Response:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer"
}
```

**Errors:**
- `401 Unauthorized` - Invalid credentials

---

### User Endpoints

#### GET `/users/me`
Get current authenticated user.

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "id": 1,
  "username": "string",
  "created_at": "2025-10-23T...",
  "is_admin": false
}
```

#### GET `/users/{username}`
Get user profile by username.

**Response:** `200 OK`
```json
{
  "user_id": 1,
  "display_name": "string",
  "bio": "string | null",
  "avatar_url": "string | null",
  "location": "string | null",
  "reputation_score": 0.0
}
```

#### PUT `/users/me/profile`
Update current user's profile.

**Request Body:**
```json
{
  "display_name": "string (optional)",
  "bio": "string (optional)",
  "avatar_url": "string (optional)",
  "location": "string (optional)"
}
```

#### POST `/users/{user_id}/follow`
Follow a user.

**Response:** `200 OK`
```json
{
  "status": "followed" | "unfollowed"
}
```

---

### Post Endpoints

#### GET `/posts/feed`
Get personalized home feed.

**Query Parameters:**
- `limit` (optional): Number of posts (default: 50)
- `page` (optional): Page number (default: 1)

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "content": "string",
    "author_id": 1,
    "created_at": "2025-10-23T...",
    "updated_at": "2025-10-23T...",
    "author": {
      "id": 1,
      "username": "string",
      "is_admin": false,
      "created_at": "2025-10-23T..."
    },
    "reactions": [],
    "engagement_score": 0.0,
    "moderation_flag_count": 0
  }
]
```

#### POST `/posts/`
Create a new post.

**Request Body:**
```json
{
  "content": "string (max 500 chars)",
  "media_url": "string (optional)",
  "parent_post_id": null
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "content": "string",
  ...
}
```

**Errors:**
- `400 Bad Request` - Content flagged by processor or validation error

#### POST `/posts/{post_id}/comment`
Create a comment on a post.

**Request Body:**
```json
{
  "content": "string"
}
```

**Response:** `201 Created`

#### POST `/posts/{post_id}/react`
Toggle reaction on a post.

**Query Parameters:**
- `reaction_type` (optional): Default "LIKE"

**Response:** `200 OK`
```json
{
  "status": "Reaction 'LIKE' added.",
  "action": "added" | "removed"
}
```

#### DELETE `/posts/{post_id}`
Delete a post (author or admin only).

**Response:** `204 No Content`

**Errors:**
- `403 Forbidden` - Not authorized
- `404 Not Found` - Post not found

---

### System Endpoints

#### GET `/healthcheck`
Check API status.

**Response:** `200 OK`
```json
{
  "status": "ok",
  "service": "agora_backend"
}
```

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Profiles Table
```sql
CREATE TABLE profiles (
    user_id INTEGER PRIMARY KEY,
    display_name VARCHAR DEFAULT '',
    bio TEXT,
    avatar_url VARCHAR,
    location VARCHAR,
    reputation_score FLOAT DEFAULT 0.0,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Followers Table
```sql
CREATE TABLE followers (
    follower_id INTEGER NOT NULL,
    following_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, following_id),
    FOREIGN KEY (follower_id) REFERENCES users(id),
    FOREIGN KEY (following_id) REFERENCES users(id)
);
```

### Posts Table
```sql
CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    author_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    media_url VARCHAR,
    parent_post_id INTEGER,
    is_comment BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id),
    FOREIGN KEY (parent_post_id) REFERENCES posts(id)
);
```

### Reactions Table
```sql
CREATE TABLE reactions (
    id INTEGER PRIMARY KEY,
    post_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    reaction_type VARCHAR DEFAULT 'LIKE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE (post_id, user_id, reaction_type)
);
```

### Content Logs Table
```sql
CREATE TABLE content_logs (
    id INTEGER PRIMARY KEY,
    post_id INTEGER NOT NULL,
    content_hash VARCHAR NOT NULL,
    is_flagged BOOLEAN DEFAULT FALSE,
    processor_version VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id)
);
```

### Flags Table
```sql
CREATE TABLE flags (
    id INTEGER PRIMARY KEY,
    post_id INTEGER NOT NULL,
    reporter_id INTEGER NOT NULL,
    reason VARCHAR NOT NULL,
    status VARCHAR DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id),
    FOREIGN KEY (reporter_id) REFERENCES users(id)
);
```

---

## Development Workflow

### Running the Full Stack

#### Terminal 1: Backend
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

#### Terminal 2: Frontend
```bash
cd frontend
npm start
```

### Testing API Endpoints

**Using FastAPI Swagger UI:**
1. Navigate to http://localhost:8000/docs
2. Use "Authorize" button to set JWT token
3. Test endpoints interactively

**Using curl:**
```bash
# Register
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -d "username=test&password=password123"

# Get feed (with token)
curl http://localhost:8000/api/v1/posts/feed \
  -H "Authorization: Bearer <your_token>"
```

### Database Management

**Reset database:**
```bash
cd backend
rm agora.db
python3 init_db.py
```

**View database:**
```bash
sqlite3 agora.db
.tables
.schema users
SELECT * FROM users;
```

---

## Security Considerations

1. **Password Storage**: bcrypt hashing with salt
2. **JWT Tokens**: 30-minute expiration, HS256 algorithm
3. **CORS**: Restricted to localhost:3000
4. **SQL Injection**: Protected by SQLAlchemy ORM
5. **Content Validation**: Pydantic schemas enforce data integrity

---

## Production Deployment Notes

### Backend
- Replace SQLite with PostgreSQL
- Use environment variables for secrets
- Enable HTTPS
- Configure proper CORS origins
- Add rate limiting
- Set up logging and monitoring

### Frontend
- Build production bundle: `npm run build`
- Serve from CDN or static hosting
- Update API base URL
- Enable service workers for PWA

---

## Troubleshooting

### Common Issues

**Issue: bcrypt version warning**
```
(trapped) error reading bcrypt version
```
**Solution:** This is a known issue with Python 3.13 and bcrypt 4.1.3. It doesn't affect functionality. To suppress, use:
```bash
pip install bcrypt==4.1.3 'passlib[bcrypt]'
```

**Issue: Module import errors**
```
ImportError: attempted relative import with no known parent package
```
**Solution:** Ensure all imports in backend use absolute imports, not relative imports.

**Issue: CORS errors in browser**
```
Access-Control-Allow-Origin error
```
**Solution:** Verify backend CORS middleware includes frontend URL and backend is running.

**Issue: Database table missing**
```
sqlalchemy.exc.OperationalError: no such table
```
**Solution:** Run database initialization:
```bash
python3 init_db.py
```

---

## Contributing

1. Follow existing code structure
2. Use absolute imports in Python
3. TypeScript strict mode enabled
4. Run tests before committing
5. Update this documentation for new features

---

## License

[Specify your license here]

---

## Contact

For questions or issues, please contact the development team.

**Last Updated:** 2025-10-23
**Document Version:** 1.0
