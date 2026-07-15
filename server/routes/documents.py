from fastapi import APIRouter, UploadFile, File, HTTPException
from services.vectorstore import ingest_pdf
from schemas.ad import DocumentIngestResponse
import shutil, os, tempfile

router = APIRouter()

@router.post("/upload", response_model=DocumentIngestResponse)
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        shutil.copyfileobj(file.file, tmp)
        tmp_path = tmp.name

    try:
        chunk_count = ingest_pdf(tmp_path)
    finally:
        os.remove(tmp_path)

    return DocumentIngestResponse(
        filename=file.filename,
        chunks_indexed=chunk_count,
        status="indexed"
    )