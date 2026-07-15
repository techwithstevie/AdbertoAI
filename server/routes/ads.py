from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from schemas.ad import AdRequest, AdResponse
from services.ad_generator import generate_ad, generate_ad_stream

router = APIRouter()

@router.post("/generate", response_model=AdResponse)
async def create_ad(request: AdRequest):
    try:
        return generate_ad(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate/stream")
async def create_ad_stream(request: AdRequest):
    return StreamingResponse(
        generate_ad_stream(request),
        media_type="text/event-stream",
    )