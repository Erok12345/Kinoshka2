import movies from "./movies.js";

const cards = document.querySelector(".cards");
const searchInput = document.querySelector(".search");
const sortSelect = document.querySelector(".sort");
const searchBtn = document.querySelector(".search-btn");
const genre = document.querySelector(".genre");

function generator(list) {
    cards.innerHTML = "";

    list.forEach(m => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
    <div class="card"> 
             <img src="1200x675mf.jpg.png">
              <h3>${m.Title}</h3>
               <p>⭐ ${m.imdb_rating} • ${m.movie_year}</p>
               <p>${m.Categories}</p>
              <button>More info</button></div>
        `;
        cards.append(div);
    });
}

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

function apply() {
    let result = [...movies];
    console.log();

    const search = searchInput.value.toLowerCase();

    if (search) {
        result = result.filter(m =>
            m.Title.toLowerCase().includes(search)
        );
    }

    if (sortSelect.value === "rating") {
        result.sort((a, b) => b.imdb_rating - a.imdb_rating);
    }
    if (sortSelect.value === "year") {
        result.sort((a, b) => b.movie_year - a.movie_year);
    }
    if (sortSelect.value === "az") {
        result.sort((a, b) => a.Title.localeCompare(b.Title));
    }

    else if (genre.value == "drama") {
        result = result.filter(m => m.Categories.toLowerCase().includes("drama"));
    } else if (genre.value == "comedy") {
        result = result.filter(m => m.Categories.toLowerCase().includes("comedy"));
    } else if (genre.value == "action") {
        result = result.filter(m => m.Categories.toLowerCase().includes("action"));
    } else if (genre.value == "horror") {
        result = result.filter(m => m.Categories.toLowerCase().includes("horror"));
    } else if (genre.value == "western") {
        result = result.filter(m => m.Categories.toLowerCase().includes("western"));
    } else if (genre.value == "romance") {
        result = result.filter(m => m.Categories.toLowerCase().includes("romance"));
    } else if (genre.value == "thriller") {
        result = result.filter(m => m.Categories.toLowerCase().includes("thriller"));
    } else if (genre.value == "fantasy") {
        result = result.filter(m => m.Categories.toLowerCase().includes("fantasy"));
    }

    generator(result);
}


searchBtn.addEventListener("click", apply);
sortSelect.addEventListener("change", apply);

generator(movies);