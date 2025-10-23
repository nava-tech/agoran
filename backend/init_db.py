#!/usr/bin/env python3
"""Initialize the database by creating all tables."""

# Import all models first so they're registered with Base
from models import user, post, moderation
from db.database import create_db_and_tables

if __name__ == "__main__":
    print("Creating database tables...")
    create_db_and_tables()
    print("Database tables created successfully!")
