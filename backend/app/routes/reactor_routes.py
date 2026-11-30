# Reactor API endpoints

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services import reactor_service

router = APIRouter(prefix="/api/reactors", tags=["Reactors"])


class ReactorStatus(BaseModel):
    id: str
    name: str
    core_temperature: float
    pressure: float
    cooling_active: bool
    is_shutdown: bool
    operating_status: str


class ReactorActionResponse(BaseModel):
    message: str
    reactor: ReactorStatus


@router.get("", response_model=list[ReactorStatus])
def get_all_reactors():
    return reactor_service.get_all_reactors()


@router.get("/{reactor_id}", response_model=ReactorStatus)
def get_reactor(reactor_id: str):
    reactor_data = reactor_service.get_reactor_by_id(reactor_id)
    if reactor_data is None:
        raise HTTPException(status_code=404, detail=f"Reactor '{reactor_id}' not found.")
    return reactor_data


@router.post("/{reactor_id}/cool", response_model=ReactorActionResponse)
def activate_cooling(reactor_id: str):
    try:
        reactor_data = reactor_service.cool_reactor(reactor_id)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    if reactor_data is None:
        raise HTTPException(status_code=404, detail=f"Reactor '{reactor_id}' not found.")

    return {
        "message": f"Cooling activated for {reactor_data['name']}.",
        "reactor": reactor_data,
    }


@router.post("/{reactor_id}/emergency-shutdown", response_model=ReactorActionResponse)
def emergency_shutdown(reactor_id: str):
    try:
        reactor_data = reactor_service.emergency_shutdown_reactor(reactor_id)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    if reactor_data is None:
        raise HTTPException(status_code=404, detail=f"Reactor '{reactor_id}' not found.")

    return {
        "message": f"Emergency shutdown completed for {reactor_data['name']}.",
        "reactor": reactor_data,
    }


@router.post("/{reactor_id}/reset", response_model=ReactorActionResponse)
def reset_reactor(reactor_id: str):
    reactor_data = reactor_service.reset_reactor(reactor_id)
    if reactor_data is None:
        raise HTTPException(status_code=404, detail=f"Reactor '{reactor_id}' not found.")

    return {
        "message": f"{reactor_data['name']} has been reset to initial values.",
        "reactor": reactor_data,
    }
