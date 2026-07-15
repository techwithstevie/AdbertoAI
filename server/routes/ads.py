from fastapi import APIRouter, HTTPException
from schemas.ad import AdRequest, AdResponse
from services.ad_generator import generate_ad

router = APIRouter()

@router.post("/generate", response_model=AdResponse)
async def create_ad(request: AdRequest):
    try:
        return generate_ad(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))