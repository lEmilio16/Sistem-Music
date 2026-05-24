from pydantic import BaseModel

class SongCreate(BaseModel):
    title: str
    duration: int
    genre: str
    album_id: int


class SongResponse(BaseModel):
    id: int
    title: str
    duration: int
    genre: str
    album_id: int

    class Config:
        from_attributes = True
