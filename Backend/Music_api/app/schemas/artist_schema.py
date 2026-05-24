from pydantic import BaseModel


class ArtistCreate(BaseModel):
    name: str
    country: str


class ArtistUpdate(BaseModel):
    name: str
    country: str


class ArtistResponse(BaseModel):
    id: int
    name: str
    country: str

    class Config:
        from_attributes = True