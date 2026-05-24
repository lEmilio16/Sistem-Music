from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.album_schema import AlbumCreate, AlbumResponse
from app.crud.album_crud import get_albums, create_album

router = APIRouter(
    prefix="/albums",
    tags=["Albums"]
)


# LISTAR
@router.get("/", response_model=list[AlbumResponse])
def list_albums(db: Session = Depends(get_db)):
    return get_albums(db)


# CREAR
@router.post("/", response_model=AlbumResponse)
def create_new_album(
    album: AlbumCreate,
    db: Session = Depends(get_db)
):
    return create_album(db, album)
