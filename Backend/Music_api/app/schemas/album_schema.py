from pydantic import BaseModel

class AlbumCreate(BaseModel):
    title: str
    year: int
    artist_id: int


class AlbumResponse(BaseModel):
    id: int
    title: str
    year: int
    artist_id: int

    class Config:
        from_attributes = True
