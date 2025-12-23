from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application configuration using environment variables"""
    
    # Database
    database_url: str = "postgresql://tasknest:tasknest@db:5432/tasknest"
    
    # API
    api_title: str = "TaskNest API"
    api_version: str = "1.0.0"
    
    # CORS - will be parsed from comma-separated string
    cors_origins: str = "http://localhost:3000,http://localhost"
    
    class Config:
        env_file = ".env"
        case_sensitive = False
    
    def get_cors_origins(self) -> List[str]:
        """Parse CORS origins from comma-separated string"""
        return [origin.strip() for origin in self.cors_origins.split(",")]


settings = Settings()
