# Start FastAPI server

import os
from pathlib import Path
import uvicorn

# Set working directory
BASE_DIR = Path(__file__).resolve().parent
os.chdir(BASE_DIR)

from app.config import APP_ENV, HOST, PORT  # noqa: E402

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host=HOST,
        port=PORT,
        reload=(APP_ENV == "development"),
    )
