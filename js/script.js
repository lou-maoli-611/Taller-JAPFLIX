let movies = [];

document.addEventListener("DOMContentLoaded", () => {

  fetch("https://japceibal.github.io/japflix_api/movies-data.json")
    .then(response => response.json())
    .then(data => {
      movies = data;
    })
    .catch(error => console.error("Error al cargar los datos:", error));

  const searchBtn = document.getElementById("btnBuscar");
  const input = document.getElementById("inputBuscar");

  searchBtn.addEventListener("click", () => {
    const query = input.value.trim().toLowerCase();
    const list = document.getElementById("lista");
    list.innerHTML = ""; 

    if (query === "") return; 

    const filtered = movies.filter(movie =>
      movie.title.toLowerCase().includes(query) ||
      movie.tagline.toLowerCase().includes(query) ||
      movie.overview.toLowerCase().includes(query) ||
      movie.genres.some(g => g.name.toLowerCase().includes(query))
    );

    showMovies(filtered);
  });
});

function showMovies(moviesList) {
  const list = document.getElementById("lista");
  list.innerHTML = "";

  if (moviesList.length === 0) {
    list.innerHTML = `<li class="list-group-item bg-dark text-white text-center">No se encontraron resultados.</li>`;
    return;
  }

  moviesList.forEach(movie => {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "bg-dark", "text-white", "border-secondary");
    li.style.cursor = "pointer";

    li.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h5>${movie.title}</h5>
          <p class="mb-0">${movie.tagline}</p>
        </div>
        <div>${getStars(movie.vote_average)}</div>
      </div>
    `;

    li.addEventListener("click", () => showMovieDetail(movie));
    list.appendChild(li);
  });
}

function getStars(vote) {
  const stars = Math.round(vote / 2); 
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += i <= stars
      ? '<i class="fa fa-star text-warning"></i>'
      : '<i class="fa fa-star-o text-secondary"></i>';
  }
  return html;
}

function showMovieDetail(movie) {

  document.getElementById("movieTitle").innerText = movie.title;
  document.getElementById("movieOverview").innerText = movie.overview;
  document.getElementById("movieGenres").innerText = movie.genres.map(g => g.name).join(", ");

  document.getElementById("year").innerText = "Año: " + movie.release_date.slice(0, 4);
  document.getElementById("runtime").innerText = "Duración: " + movie.runtime + " min";
  document.getElementById("budget").innerText = "Presupuesto: $" + movie.budget.toLocaleString();
  document.getElementById("revenue").innerText = "Ganancias: $" + movie.revenue.toLocaleString();

  const offcanvas = new bootstrap.Offcanvas("#movieInfo");
  offcanvas.show();
}