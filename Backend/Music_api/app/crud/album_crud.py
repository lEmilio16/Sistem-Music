from app.models.album_model import Album

# LISTAR

def get_albums(db):
    return db.query(Album).all()


# CREAR

def create_album(db, album):
    new_album = Album(
        title=album.title,
        year=album.year,
        artist_id=album.artist_id
    )

    db.add(new_album)
    db.commit()
    db.refresh(new_album)

    return new_album
