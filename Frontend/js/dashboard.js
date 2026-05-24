let dashboardArtists = [];
let dashboardAlbums = [];
let dashboardSongs = [];

// Load dashboard data on page load
document.addEventListener("DOMContentLoaded", () => {
    loadDashboardData();
    updateClock();
    setInterval(updateClock, 1000);
});

// Load all dashboard data
async function loadDashboardData() {
    try {
        // Fetch all data in parallel
        const [artists, albums, songs] = await Promise.all([
            api.getArtists(),
            api.getAlbums(),
            api.getSongs(),
        ]);

        dashboardArtists = artists;
        dashboardAlbums = albums;
        dashboardSongs = songs;

        // Update statistics
        updateStats();

        // Render content
        renderArtistsList();
        renderSongsList();
        renderGenres();
    } catch (error) {
        console.error("Error loading dashboard data:", error);
        api.showAlert("Error al cargar datos del dashboard", "danger");
    }
}

// Update statistics
function updateStats() {
    document.getElementById("total-artists").textContent = dashboardArtists.length;
    document.getElementById("total-albums").textContent = dashboardAlbums.length;
    document.getElementById("total-songs").textContent = dashboardSongs.length;

    // Count unique genres
    const genres = new Set(dashboardSongs.map((song) => song.genre));
    document.getElementById("total-genres").textContent = genres.size;
}

// Render last artists
function renderArtistsList() {
    const container = document.getElementById("artists-list");

    if (dashboardArtists.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No hay artistas registrados</p>';
        return;
    }

    const lastArtists = dashboardArtists.slice(-5).reverse();

    let html = '<ul class="list-group list-group-flush">';
    lastArtists.forEach((artist) => {
        const albumCount = dashboardAlbums.filter((a) => a.artist_id === artist.id).length;
        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center border-0 py-3">
                <div>
                    <h6 class="mb-1">${artist.name}</h6>
                    <small class="text-muted"><i class="fas fa-flag me-1"></i>${artist.country}</small>
                </div>
                <span class="badge bg-primary rounded-pill">${albumCount} álbumes</span>
            </li>
        `;
    });
    html += "</ul>";

    container.innerHTML = html;
}

// Render last songs
function renderSongsList() {
    const container = document.getElementById("songs-list");

    if (dashboardSongs.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No hay canciones registradas</p>';
        return;
    }

    const lastSongs = dashboardSongs.slice(-5).reverse();

    let html = '<ul class="list-group list-group-flush">';
    lastSongs.forEach((song) => {
        const duration = api.formatDuration(song.duration);
        html += `
            <li class="list-group-item border-0 py-3">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <h6 class="mb-1"><i class="fas fa-music me-2"></i>${song.title}</h6>
                        <small class="text-muted">${song.genre}</small>
                    </div>
                    <small class="text-muted">${duration}</small>
                </div>
            </li>
        `;
    });
    html += "</ul>";

    container.innerHTML = html;
}

// Render genres
function renderGenres() {
    const container = document.getElementById("genres-container");

    if (dashboardSongs.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No hay géneros registrados</p>';
        return;
    }

    // Count songs by genre
    const genreMap = {};
    dashboardSongs.forEach((song) => {
        genreMap[song.genre] = (genreMap[song.genre] || 0) + 1;
    });

    // Sort by count
    const sortedGenres = Object.entries(genreMap).sort(([, a], [, b]) => b - a);

    let html = '<div class="row">';
    sortedGenres.forEach(([genre, count]) => {
        const percentage = Math.round((count / dashboardSongs.length) * 100);
        const colors = ["primary", "success", "warning", "danger", "info", "secondary"];
        const color = colors[Math.floor(Math.random() * colors.length)];

        html += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card border-0">
                    <div class="card-body">
                        <h6 class="card-title mb-3">
                            <span class="badge bg-${color} me-2">${count}</span>${genre}
                        </h6>
                        <div class="progress" style="height: 10px;">
                            <div class="progress-bar bg-${color}" style="width: ${percentage}%"></div>
                        </div>
                        <small class="text-muted d-block mt-2">${percentage}% de las canciones</small>
                    </div>
                </div>
            </div>
        `;
    });
    html += "</div>";

    container.innerHTML = html;
}

// Update clock
function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
    document.getElementById("current-time").textContent = time;
}
