let songs = [];
let albums = [];
let artists = [];
let filteredSongs = [];
let allGenres = [];
let songToDelete = null;

// Load songs on page load
document.addEventListener("DOMContentLoaded", () => {
    loadSongs();
    loadAlbumsForSelect();

    // Search functionality
    document.getElementById("searchSong").addEventListener("input", (e) => {
        filterSongs();
    });

    // Genre filter
    document.getElementById("filterGenre").addEventListener("input", (e) => {
        filterSongs();
    });
});

// Load all songs
async function loadSongs() {
    try {
        songs = await api.getSongs();
        extractGenres();
        renderGenreBadges();
        renderSongs(songs);
    } catch (error) {
        api.showAlert("Error al cargar canciones", "danger");
    }
}

// Load albums for dropdown
async function loadAlbumsForSelect() {
    try {
        albums = await api.getAlbums();
        artists = await api.getArtists();
        populateAlbumSelect();
    } catch (error) {
        console.error("Error loading albums:", error);
    }
}

// Populate album select dropdown
function populateAlbumSelect() {
    const select = document.getElementById("songAlbum");
    select.innerHTML = '<option value="">Selecciona un álbum...</option>';

    albums.forEach((album) => {
        const artist = artists.find((a) => a.id === album.artist_id);
        const artistName = artist ? artist.name : "Desconocido";
        const option = document.createElement("option");
        option.value = album.id;
        option.textContent = `${album.title} - ${artistName}`;
        select.appendChild(option);
    });
}

// Extract unique genres
function extractGenres() {
    const genreSet = new Set();
    songs.forEach((song) => {
        genreSet.add(song.genre);
    });
    allGenres = Array.from(genreSet).sort();
}

// Render genre badges
function renderGenreBadges() {
    const container = document.getElementById("genre-badges");
    if (allGenres.length === 0) {
        container.innerHTML = '<small class="text-muted">No hay géneros registrados</small>';
        return;
    }

    container.innerHTML = allGenres
        .map(
            (genre) => `
        <span class="badge bg-info cursor-pointer genre-badge" onclick="filterByGenre('${genre}')">
            <i class="fas fa-tag me-1"></i>${genre}
        </span>
    `,
        )
        .join("");
}

// Filter songs
function filterSongs() {
    const searchTerm = document.getElementById("searchSong").value.toLowerCase();
    const genreFilter = document.getElementById("filterGenre").value.toLowerCase();

    filteredSongs = songs.filter((song) => {
        const matchesSearch = song.title.toLowerCase().includes(searchTerm);
        const matchesGenre = !genreFilter || song.genre.toLowerCase().includes(genreFilter);
        return matchesSearch && matchesGenre;
    });

    renderSongs(filteredSongs);
}

// Filter by genre badge
function filterByGenre(genre) {
    document.getElementById("filterGenre").value = genre;
    filterSongs();
}

// Render songs table
function renderSongs(data) {
    const container = document.getElementById("songs-container");

    if (data.length === 0) {
        container.innerHTML = `
            <div class="text-center p-5">
                <i class="fas fa-inbox text-muted" style="font-size: 3rem;"></i>
                <p class="text-muted mt-3">No hay canciones registradas</p>
            </div>
        `;
        return;
    }

    let html = `
        <table class="table table-hover mb-0">
            <thead class="table-light">
                <tr>
                    <th style="width: 5%;">ID</th>
                    <th style="width: 30%;">Título</th>
                    <th style="width: 20%;">Género</th>
                    <th style="width: 15%;">Duración</th>
                    <th style="width: 20%;">Álbum</th>
                    <th style="width: 10%;" class="text-center">Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    data.forEach((song) => {
        const album = albums.find((a) => a.id === song.album_id);
        const albumTitle = album ? album.title : "Desconocido";
        const duration = api.formatDuration(song.duration);

        html += `
            <tr class="align-middle">
                <td><span class="badge bg-info">${song.id}</span></td>
                <td>
                    <i class="fas fa-music me-2 text-primary"></i>
                    <strong>${song.title}</strong>
                </td>
                <td>
                    <span class="badge bg-warning text-dark">${song.genre}</span>
                </td>
                <td>
                    <i class="fas fa-clock me-2 text-muted"></i>${duration}
                </td>
                <td>
                    <small class="text-muted">${albumTitle}</small>
                </td>
                <td class="text-center">
                    <button class="btn btn-sm btn-danger" disabled title="Eliminar no disponible en API">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    container.innerHTML = html;
}

// Save song
async function saveSong() {
    const title = document.getElementById("songTitle").value;
    const duration = document.getElementById("songDuration").value;
    const genre = document.getElementById("songGenre").value;
    const album_id = document.getElementById("songAlbum").value;

    if (!title || !duration || !genre || !album_id) {
        api.showAlert("Por favor complete todos los campos", "warning");
        return;
    }

    try {
        await api.createSong({
            title,
            duration: parseInt(duration),
            genre,
            album_id: parseInt(album_id),
        });
        api.showAlert("Canción creada correctamente", "success");

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("addSongModal"));
        if (modal) modal.hide();

        // Reset form
        document.getElementById("songForm").reset();
        document.getElementById("songId").value = "";

        // Reload songs
        loadSongs();
    } catch (error) {
        api.showAlert("Error al guardar canción", "danger");
    }
}

// NOTE: Delete operation is NOT available in the backend API
// Backend only supports: GET /songs/, GET /songs/genre/{genre}, POST /songs/
// No DELETE endpoint exists for songs

// Reset form when modal is hidden
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("addSongModal");
    if (modal) {
        modal.addEventListener("hidden.bs.modal", () => {
            document.getElementById("songForm").reset();
            document.getElementById("songId").value = "";
        });
    }
});
