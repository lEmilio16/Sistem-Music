from app.models.artist_model import Artist


# LISTAR
def get_artists(db):
    return db.query(Artist).all()


# CREAR
def create_artist(db, artist):
    new_artist = Artist(
        name=artist.name,
        country=artist.country
    )

    db.add(new_artist)
    db.commit()
    db.refresh(new_artist)

    return new_artist


# ACTUALIZAR
def update_artist(db, artist_id, artist_data):
    artist = db.query(Artist).filter(Artist.id == artist_id).first()

    if not artist:
        return None

    artist.name = artist_data.name
    artist.country = artist_data.country

    db.commit()
    db.refresh(artist)

    return artist


# ELIMINAR
def delete_artist(db, artist_id):
    artist = db.query(Artist).filter(Artist.id == artist_id).first()

    if not artist:
        return None

    db.delete(artist)
    db.commit()

    return artist