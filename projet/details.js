const API_KEY = "e4b90327227c88daac14c0bd0c1f93cd";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const type = params.get("type") || "movie";

const container = document.getElementById("details-container");

async function fetchDetails() {
  try {
    const response = await fetch(`${BASE_URL}/${type}/${id}?api_key=${API_KEY}&language=fr-FR`);
    const movie = await response.json();

    container.innerHTML = `
      <div>
        <img src="${movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : "https://via.placeholder.com/300x450"}" 
             alt="${movie.title || movie.name}">
      </div>
      <div>
        <h1>${movie.title || movie.name}</h1>
        <p>${movie.overview || "Pas de description disponible."}</p>
        <button>▶ Lancer la lecture</button>
      </div>
    `;
  } catch (error) {
    console.error("Erreur récupération détails :", error);
    container.innerHTML = "<p>Impossible de charger les détails du film.</p>";
  }
}

fetchDetails();
