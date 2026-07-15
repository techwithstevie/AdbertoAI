from pydantic import BaseModel, Field
from typing import Optional

class AdRequest(BaseModel):
    product_name: str = Field(..., min_length=2)
    target_audience: str
    tone: str = Field(default="professional", examples=["professional", "empathetic", "energetic"])
    channel: str = Field(default="social", examples=["social", "print", "web-banner"])
    max_length: int = Field(default=280, ge=50, le=1000)

class AdResponse(BaseModel):
    headline: str
    body: str
    disclaimer: str
    sources: list[str]

class DocumentIngestResponse(BaseModel):
    filename: str
    chunks_indexed: int
    status: str