from app.models.song_model import Song

# LISTAR

def get_songs(db):
    return db.query(Song).all()


# BUSCAR POR GÉNERO

def get_songs_by_genre(db, genre: str):
    return db.query(Song).filter(Song.genre == genre).all()


# CREAR

def create_song(db, song):
    new_song = Song(
        title=song.title,
        duration=song.duration,
        genre=song.genre,
        album_id=song.album_id
    )

    db.add(new_song)
    db.commit()
    db.refresh(new_song)

    return new_song
