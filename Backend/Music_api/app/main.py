from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.artist_routes import router as artist_router
from app.routes.album_routes import router as album_router
from app.routes.song_routes import router as song_router
from app.config.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Music API"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(artist_router)
app.include_router(album_router)
app.include_router(song_router)

@app.get("/")
def home():
    return {
        "message": "API de música"
    }
