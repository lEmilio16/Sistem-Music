// API Base URL
const API_BASE_URL = "http://127.0.0.1:8000";

// API Functions
const api = {
    // Artists
    getArtists: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/artists/`);
            if (!response.ok) throw new Error("Error al obtener artistas");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            return [];
        }
    },

    createArtist: async (data) => {
        try {
            const response = await fetch(`${API_BASE_URL}/artists/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error("Error al crear artista");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },

    updateArtist: async (id, data) => {
        try {
            const response = await fetch(`${API_BASE_URL}/artists/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error("Error al actualizar artista");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },

    deleteArtist: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/artists/${id}`, {
                method: "DELETE",
            });
            if (!response.ok) throw new Error("Error al eliminar artista");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },

    // Albums
    getAlbums: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/albums/`);
            if (!response.ok) throw new Error("Error al obtener álbumes");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            return [];
        }
    },

    createAlbum: async (data) => {
        try {
            const response = await fetch(`${API_BASE_URL}/albums/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error("Error al crear álbum");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },

    // Songs
    getSongs: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/songs/`);
            if (!response.ok) throw new Error("Error al obtener canciones");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            return [];
        }
    },

    getSongsByGenre: async (genre) => {
        try {
            const response = await fetch(`${API_BASE_URL}/songs/genre/${genre}`);
            if (!response.ok) throw new Error("Error al obtener canciones por género");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            return [];
        }
    },

    createSong: async (data) => {
        try {
            const response = await fetch(`${API_BASE_URL}/songs/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error("Error al crear canción");
            return await response.json();
        } catch (error) {
            console.error("Error:", error);
            throw error;
        }
    },

    // Utilities
    formatDuration: (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, "0")}`;
    },

    showAlert: (message, type = "success") => {
        const alertHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;

        // Insert at the top of the container
        const container = document.querySelector(".container-fluid");
        if (container) {
            const alertDiv = document.createElement("div");
            alertDiv.innerHTML = alertHTML;
            container.insertBefore(alertDiv.firstElementChild, container.firstChild);
        }
    },
};

// Fetch with error handling wrapper
async function fetchWithErrorHandling(url, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Fetch error:", error);
        throw error;
    }
}
