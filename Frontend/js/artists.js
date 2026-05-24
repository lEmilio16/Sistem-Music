let artists = [];
let filteredArtists = [];
let artistToDelete = null;

// Load artists on page load
document.addEventListener("DOMContentLoaded", () => {
    loadArtists();

    // Search functionality
    document.getElementById("searchArtist").addEventListener("input", (e) => {
        filterArtists(e.target.value);
    });
});

// Load all artists
async function loadArtists() {
    try {
        artists = await api.getArtists();
        renderArtists(artists);
    } catch (error) {
        api.showAlert("Error al cargar artistas", "danger");
    }
}

// Filter artists
function filterArtists(searchTerm) {
    filteredArtists = artists.filter(
        (artist) =>
            artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            artist.country.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    renderArtists(filteredArtists);
}

// Render artists table
function renderArtists(data) {
    const container = document.getElementById("artists-container");

    if (data.length === 0) {
        container.innerHTML = `
            <div class="text-center p-5">
                <i class="fas fa-inbox text-muted" style="font-size: 3rem;"></i>
                <p class="text-muted mt-3">No hay artistas registrados</p>
            </div>
        `;
        return;
    }

    let html = `
        <table class="table table-hover mb-0">
            <thead class="table-light">
                <tr>
                    <th style="width: 5%;">ID</th>
                    <th style="width: 40%;">Nombre</th>
                    <th style="width: 35%;">País</th>
                    <th style="width: 20%;" class="text-center">Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    data.forEach((artist) => {
        html += `
            <tr class="align-middle">
                <td><span class="badge bg-primary">${artist.id}</span></td>
                <td>
                    <i class="fas fa-user-tie me-2 text-primary"></i>
                    <strong>${artist.name}</strong>
                </td>
                <td>
                    <i class="fas fa-flag me-2 text-muted"></i>${artist.country}
                </td>
                <td class="text-center">
                    <button class="btn btn-sm btn-warning" onclick="editArtist(${artist.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteArtistClick(${artist.id}, '${artist.name}')">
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

// Save artist (create or update)
async function saveArtist() {
    const id = document.getElementById("artistId").value;
    const name = document.getElementById("artistName").value;
    const country = document.getElementById("artistCountry").value;

    if (!name || !country) {
        api.showAlert("Por favor complete todos los campos", "warning");
        return;
    }

    try {
        if (id) {
            await api.updateArtist(id, { name, country });
            api.showAlert("Artista actualizado correctamente", "success");
        } else {
            await api.createArtist({ name, country });
            api.showAlert("Artista creado correctamente", "success");
        }

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("addArtistModal"));
        if (modal) modal.hide();

        // Reset form
        document.getElementById("artistForm").reset();
        document.getElementById("artistId").value = "";

        // Reload artists
        loadArtists();
    } catch (error) {
        api.showAlert("Error al guardar artista", "danger");
    }
}

// Edit artist
async function editArtist(id) {
    const artist = artists.find((a) => a.id === id);
    if (artist) {
        document.getElementById("artistName").value = artist.name;
        document.getElementById("artistCountry").value = artist.country;
        document.getElementById("artistId").value = id;

        // Change modal title and show
        const modal = new bootstrap.Modal(document.getElementById("addArtistModal"));
        modal.show();
    }
}

// Delete artist
function deleteArtistClick(id, name) {
    artistToDelete = id;
    document.getElementById("deleteArtistName").textContent = name;
    const modal = new bootstrap.Modal(document.getElementById("deleteConfirmModal"));
    modal.show();
}

// Confirm delete
async function confirmDelete() {
    if (!artistToDelete) return;

    try {
        await api.deleteArtist(artistToDelete);
        api.showAlert("Artista eliminado correctamente", "success");

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("deleteConfirmModal"));
        if (modal) modal.hide();

        // Reload artists
        loadArtists();
        artistToDelete = null;
    } catch (error) {
        api.showAlert("Error al eliminar artista", "danger");
    }
}

// Reset form when modal is hidden
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("addArtistModal");
    if (modal) {
        modal.addEventListener("hidden.bs.modal", () => {
            document.getElementById("artistForm").reset();
            document.getElementById("artistId").value = "";
        });
    }
});
