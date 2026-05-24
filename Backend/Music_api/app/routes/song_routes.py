from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.song_schema import SongCreate, SongResponse
from app.crud.song_crud import get_songs, get_songs_by_genre, create_song

router = APIRouter(
    prefix="/songs",
    tags=["Songs"]
)


# LISTAR
@router.get("/", response_model=list[SongResponse])
def list_songs(db: Session = Depends(get_db)):
    return get_songs(db)


# BUSCAR POR GÉNERO
@router.get("/genre/{genre}", response_model=list[SongResponse])
def list_songs_by_genre(
    genre: str,
    db: Session = Depends(get_db)
):
    return get_songs_by_genre(db, genre)


# CREAR
@router.post("/", response_model=SongResponse)
def create_new_song(
    song: SongCreate,
    db: Session = Depends(get_db)
):
    return create_song(db, song)
