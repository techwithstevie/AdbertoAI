from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "Adberto AI"
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "gpt-oss:120b-cloud"
    EMBEDDING_MODEL: str = "nomic-embed-text"
    CHROMA_PERSIST_DIR: str = "app/data/chroma_db"
    COLLECTION_NAME: str = "pharma_products"
    CORS_ORIGINS: list[str] = ["*"]

    class Config:
        env_file = ".env"

settings = Settings()