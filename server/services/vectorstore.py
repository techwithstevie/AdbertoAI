from langchain_ollama import OllamaEmbeddings
from langchain_chroma import Chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from config import settings
import os
import time

def get_embeddings():
    return OllamaEmbeddings(
        model=settings.EMBEDDING_MODEL,
        base_url=settings.OLLAMA_BASE_URL
    )

def get_vectorstore():
    return Chroma(
        collection_name=settings.COLLECTION_NAME,
        embedding_function=get_embeddings(),
        persist_directory=settings.CHROMA_PERSIST_DIR
    )

def ingest_pdf(file_path: str) -> int:
    t0 = time.time()
    loader = PyPDFLoader(file_path)
    documents = loader.load()
    t1 = time.time()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=600,
        chunk_overlap=80
    )
    chunks = splitter.split_documents(documents)
    t2 = time.time()

    vectorstore = get_vectorstore()
    vectorstore.add_documents(chunks)
    t3 = time.time()

    print(f"Load: {t1-t0:.2f}s, Split: {t2-t1:.2f}s, Embed+Add: {t3-t2:.2f}s")
    return len(chunks)