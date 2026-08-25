
const API_KEY = "b45a3683ee5a47e39993f827e2ef4239";
const gamesContainer = document.querySelector("#games");
const searchInput = document.querySelector(".search-bar input");
const noResults = document.querySelector(".no-results");
const filterButtons = document.querySelectorAll(".filter-button");

let allGames = [];
let currentFilter = "all";
let searchText = "";


// ============================================
// OBTENER JUEGOS DE RAWG
// ============================================

async function getGames() {

    try {

        const response = await fetch(
            `https://api.rawg.io/api/games?key=${API_KEY}&page_size=20`
        );

        if (!response.ok) {
            throw new Error("Error al obtener los juegos");
        }

        const data = await response.json();

        allGames = data.results;

        console.log("Juegos obtenidos:", allGames);

        mostrarJuegos(allGames);

    } catch (error) {

        console.error("Error:", error);

    }

}


// ============================================
// MOSTRAR JUEGOS
// ============================================

function mostrarJuegos(games) {

    gamesContainer.innerHTML = "";

    if (games.length === 0) {

        noResults.style.display = "block";
        return;

    }

    noResults.style.display = "none";


    games.forEach((game) => {

        const card = document.createElement("article");

        card.classList.add("games-card");


        // ==============================
        // GÉNEROS
        // ==============================

        const genres = game.genres
            .map(genre => genre.name)
            .join(" / ");


        // ==============================
        // PLATAFORMAS
        // ==============================

        const platforms = game.platforms
            ? game.platforms
                .map(item => item.platform.name)
                .join(" / ")
            : "Unknown";


        // ==============================
        // HTML DE LA TARJETA
        // ==============================

        card.innerHTML = `

            <img 
                src="${game.background_image || "../more/img/no-image.jpg"}"
                alt="${game.name}"
            >

            <h2>${game.name}</h2>

            <p class="text-game">
                ${genres || "Unknown genre"}
            </p>

            <p class="game-rating">
                ⭐ ${game.rating || "N/A"} / 5
            </p>

            <div class="extra-info">

                <p>
                    <strong>Release:</strong>
                    ${game.released || "Unknown"}
                </p>

                <p>
                    <strong>Platforms:</strong>
                    ${platforms}
                </p>

            </div>

            <button class="game-button">
                View more
            </button>

        `;


        gamesContainer.appendChild(card);

    });


    activarBotones();

}


// ============================================
// VIEW MORE
// ============================================

function activarBotones() {

    const gameButtons = document.querySelectorAll(".game-button");


    gameButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".games-card");

            const extraInfo =
                card.querySelector(".extra-info");


            extraInfo.classList.toggle("active");


            if (extraInfo.classList.contains("active")) {

                button.textContent = "View less";

            } else {

                button.textContent = "View more";

            }

        });

    });

}


// ============================================
// BUSCADOR
// ============================================

searchInput.addEventListener("input", () => {

    searchText =
        searchInput.value.toLowerCase().trim();

    filtrarJuegos();

});


// ============================================
// FILTROS
// ============================================

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        currentFilter =
            button.dataset.filter;


        // Quitar active

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

        });


        // Activar botón

        button.classList.add("active");


        filtrarJuegos();

    });

});


// ============================================
// FILTRAR JUEGOS
// ============================================

function filtrarJuegos() {

    const filteredGames = allGames.filter((game) => {

        // BUSCADOR
        const name = game.name.toLowerCase();

        const matchesSearch =
            name.includes(searchText);


        // FILTRO DE GÉNERO
        let matchesFilter = true;

        if (currentFilter !== "all") {

            matchesFilter = game.genres.some(
                genre =>
                    genre.name.toLowerCase() === currentFilter.toLowerCase()
            );

        }


        return matchesSearch && matchesFilter;

    });


    mostrarJuegos(filteredGames);

}


// ============================================
// INICIAR
// ============================================

getGames();