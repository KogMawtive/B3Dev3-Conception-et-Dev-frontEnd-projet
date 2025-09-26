const API_KEY = "e4b90327227c88daac14c0bd0c1f93cd";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const carouselTrack = document.querySelector(".carousel-track");
const moviesRow = document.querySelector(".movies-row");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

// ----- Crée une carte de film -----
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.classList.add("movie-card");

  card.innerHTML = `
    <img src="${movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : "https://via.placeholder.com/300x450"}" 
         alt="${movie.title || movie.name}">
    <h3>${movie.title || movie.name}</h3>
    <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"} / 10</p>
    <div class="movie-description">
      ${movie.overview ? movie.overview.slice(0, 150) + "..." : "Pas de description disponible."}
    </div>
  `;

  // Redirection vers la page détails
  card.addEventListener("click", () => {
    window.location.href = `details.html?id=${movie.id}&type=${movie.title ? "movie" : "tv"}`;
  });

  return card;
}

// ----- Charger films populaires (carrousel) -----
async function loadCarousel() {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR`);
  const data = await res.json();

  data.results.slice(0, 10).forEach(movie => {
    const img = document.createElement("img");
    img.src = IMAGE_BASE_URL + movie.backdrop_path;
    img.alt = movie.title;
    carouselTrack.appendChild(img);
  });
}

// ----- Charger tendances (row) -----
async function loadTrending() {
  const res = await fetch(`${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=fr-FR`);
  const data = await res.json();

  data.results.slice(0, 15).forEach(movie => {
    moviesRow.appendChild(createMovieCard(movie));
  });
}

// ----- Recherche -----
searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  moviesRow.innerHTML = "";

  const query = searchInput.value.trim();
  if (!query) return;

  const res = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&language=fr-FR&query=${query}`);
  const data = await res.json();

  if (data.results.length === 0) {
    moviesRow.innerHTML = "<p>Aucun résultat trouvé.</p>";
  } else {
    data.results.forEach(movie => {
      if (movie.poster_path) moviesRow.appendChild(createMovieCard(movie));
    });
  }
});

// ----- Navigation (Accueil, Films, Séries) -----
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", async (e) => {
    e.preventDefault();
    moviesRow.innerHTML = "";

    const section = e.target.dataset.section;
    let url = "";

    if (section === "movies") {
      url = `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=fr-FR`;
    } else if (section === "series") {
      url = `${BASE_URL}/tv/top_rated?api_key=${API_KEY}&language=fr-FR`;
    } else {
      url = `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=fr-FR`;
    }

    const res = await fetch(url);
    const data = await res.json();
    data.results.forEach(movie => moviesRow.appendChild(createMovieCard(movie)));
  });
});

// Charger au démarrage
loadCarousel();
loadTrending();
