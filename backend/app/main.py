# Initialize FastAPI app

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.config import ALLOWED_ORIGINS, APP_ENV
from app.routes.reactor_routes import router as reactor_router

app = FastAPI(
    title="Nuclear Reactor Monitoring Simulator",
    description="Educational OOP API demonstrating Classes, Objects, and Access Modifiers.",
    version="1.0.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    status: str
    environment: str


@app.get("/health", response_model=HealthResponse, tags=["Health"])
def health_check():
    return {"status": "ok", "environment": APP_ENV}


app.include_router(reactor_router)
