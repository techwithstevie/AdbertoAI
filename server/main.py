from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import ads, documents
from config import settings

app = FastAPI(title=settings.APP_NAME, version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ads.router, prefix="/api/v1/ads", tags=["ads"])
app.include_router(documents.router, prefix="/api/v1/documents", tags=["documents"])

@app.get("/health")
async def health():
    return {"status": "ok"}