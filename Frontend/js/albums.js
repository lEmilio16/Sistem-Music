let albums = [];
let artists = [];
let filteredAlbums = [];
let albumToDelete = null;

// Load albums on page load
document.addEventListener("DOMContentLoaded", () => {
    loadAlbums();
    loadArtistsForSelect();

    // Search functionality
    document.getElementById("searchAlbum").addEventListener("input", (e) => {
        filterAlbums(e.target.value);
    });
});

// Load all albums
async function loadAlbums() {
    try {
        albums = await api.getAlbums();
        renderAlbums(albums);
    } catch (error) {
        api.showAlert("Error al cargar álbumes", "danger");
    }
}

// Load artists for dropdown
async function loadArtistsForSelect() {
    try {
        artists = await api.getArtists();
        populateArtistSelect();
    } catch (error) {
        console.error("Error loading artists:", error);
    }
}

// Populate artist select dropdown
function populateArtistSelect() {
    const select = document.getElementById("albumArtist");
    select.innerHTML = '<option value="">Selecciona un artista...</option>';

    artists.forEach((artist) => {
        const option = document.createElement("option");
        option.value = artist.id;
        option.textContent = artist.name;
        select.appendChild(option);
    });
}

// Filter albums
function filterAlbums(searchTerm) {
    filteredAlbums = albums.filter((album) => {
        const artist = artists.find((a) => a.id === album.artist_id);
        const artistName = artist ? artist.name : "Desconocido";
        return (
            album.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            artistName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });
    renderAlbums(filteredAlbums);
}

// Render albums as cards
function renderAlbums(data) {
    const container = document.getElementById("albums-container");

    if (data.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="text-center p-5">
                    <i class="fas fa-inbox text-muted" style="font-size: 3rem;"></i>
                    <p class="text-muted mt-3">No hay álbumes registrados</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = data
        .map((album) => {
            const artist = artists.find((a) => a.id === album.artist_id);
            const artistName = artist ? artist.name : "Desconocido";

            return `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card album-card border-0 h-100 shadow-sm">
                    <div class="album-cover bg-gradient">
                        <i class="fas fa-compact-disc"></i>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${album.title}</h5>
                        <p class="card-text text-muted mb-1">
                            <small><i class="fas fa-user me-1"></i>${artistName}</small>
                        </p>
                        <p class="card-text text-muted mb-3">
                            <small><i class="fas fa-calendar me-1"></i>${album.year}</small>
                        </p>
                        <div class="btn-group w-100" role="group">
                            <button class="btn btn-sm btn-outline-warning" disabled title="Editar no disponible en API">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" disabled title="Eliminar no disponible en API">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        })
        .join("");
}

// Save album
async function saveAlbum() {
    const id = document.getElementById("albumId").value;
    const title = document.getElementById("albumTitle").value;
    const year = document.getElementById("albumYear").value;
    const artist_id = document.getElementById("albumArtist").value;

    if (!title || !year || !artist_id) {
        api.showAlert("Por favor complete todos los campos", "warning");
        return;
    }

    try {
        await api.createAlbum({
            title,
            year: parseInt(year),
            artist_id: parseInt(artist_id),
        });
        api.showAlert("Álbum creado correctamente", "success");

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("addAlbumModal"));
        if (modal) modal.hide();

        // Reset form
        document.getElementById("albumForm").reset();
        document.getElementById("albumId").value = "";

        // Reload albums
        loadAlbums();
    } catch (error) {
        api.showAlert("Error al guardar álbum", "danger");
    }
}

// NOTE: Edit and Delete operations are NOT available in the backend API
// Backend only supports: GET /albums/ and POST /albums/
// No PUT or DELETE endpoints exist for albums

// Reset form when modal is hidden
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("addAlbumModal");
    if (modal) {
        modal.addEventListener("hidden.bs.modal", () => {
            document.getElementById("albumForm").reset();
            document.getElementById("albumId").value = "";
        });
    }
});
