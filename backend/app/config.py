# Load environment settings

import os
from dotenv import load_dotenv

load_dotenv()

APP_ENV = os.getenv("APP_ENV", "development")
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")

# Parse CORS origins
ALLOWED_ORIGINS = [
    origin.strip() for origin in FRONTEND_URL.split(",") if origin.strip()
]
