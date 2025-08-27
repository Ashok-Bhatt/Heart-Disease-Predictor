from pydantic_settings import BaseSettings,  SettingsConfigDict
from typing import List

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8')
    cors_origin : str
        
settings = Settings()