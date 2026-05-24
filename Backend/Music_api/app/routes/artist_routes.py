from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.artist_schema import (
    ArtistCreate,
    ArtistUpdate,
    ArtistResponse
)

from app.crud.artist_crud import (
    get_artists,
    create_artist,
    update_artist,
    delete_artist
)

router = APIRouter(
    prefix="/artists",
    tags=["Artists"]
)


# LISTAR
@router.get("/", response_model=list[ArtistResponse])
def list_artists(db: Session = Depends(get_db)):
    return get_artists(db)


# CREAR
@router.post("/", response_model=ArtistResponse)
def create_new_artist(
    artist: ArtistCreate,
    db: Session = Depends(get_db)
):
    return create_artist(db, artist)


# ACTUALIZAR
@router.put("/{artist_id}", response_model=ArtistResponse)
def update_existing_artist(
    artist_id: int,
    artist: ArtistUpdate,
    db: Session = Depends(get_db)
):
    updated_artist = update_artist(db, artist_id, artist)

    if not updated_artist:
        raise HTTPException(
            status_code=404,
            detail="Artist not found"
        )

    return updated_artist


# ELIMINAR
@router.delete("/{artist_id}")
def remove_artist(
    artist_id: int,
    db: Session = Depends(get_db)
):
    deleted_artist = delete_artist(db, artist_id)

    if not deleted_artist:
        raise HTTPException(
            status_code=404,
            detail="Artist not found"
        )

    return {
        "message": "Artist deleted successfully"
    }