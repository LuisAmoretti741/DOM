console.log('pagina due funziona')

const nintendoGames = [
    {
        title: "The Legend of Zelda: Breath of the Wild",
        platform: ["Nintendo Switch", "Wii U"],
        genre: ["Action-Adventure", "Open World"],
        releaseYear: 2017,
        developer: "Monolith Soft, Nintendo EPD",
        isMultiplayer: false,
        rating: 97,
        priceUSD: 49.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81KGsbq8ekL._AC_UF894,1000_QL80_.jpg"
    },
    {
        title: "Super Mario Odyssey",
        platform: ["Nintendo Switch"],
        genre: ["Platform", "Adventure"],
        releaseYear: 2017,
        developer: "Nintendo EPD",
        isMultiplayer: true,
        rating: 97,
        priceUSD: 69.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/91-VfRp-i0L.jpg"
    },
    {
        title: "Animal Crossing: New Horizons",
        platform: ["Nintendo Switch"],
        genre: ["Life Simulation", "Social Simulation"],
        releaseYear: 2020,
        developer: "Nintendo EPD",
        isMultiplayer: true,
        rating: 90,
        priceUSD: 39.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81s8etnYPrL.jpg"
    },
    {
        title: "Metroid Dread",
        platform: ["Nintendo Switch"],
        genre: ["Action-Adventure", "Platform"],
        releaseYear: 2021,
        developer: "MercurySteam, Nintendo EPD",
        isMultiplayer: false,
        rating: 88,
        priceUSD: 59.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/8176HX52haL._AC_UF894,1000_QL80_.jpg"
    },
    {
        title: "Splatoon 3",
        platform: ["Nintendo Switch"],
        genre: ["Shooter", "Action"],
        releaseYear: 2022,
        developer: "Nintendo EPD",
        isMultiplayer: true,
        rating: 83,
        priceUSD: 19.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81dRB41yHrL._AC_UF894,1000_QL80_.jpg"
    },
    {
        title: "Pokémon Scarlet and Violet",
        platform: ["Nintendo Switch"],
        genre: ["RPG", "Adventure"],
        releaseYear: 2022,
        developer: "Game Freak",
        isMultiplayer: true,
        rating: 72,
        priceUSD: 29.99,
        isExclusive: true,
        img: "https://www.nintendo.com/ph/switch/scarlet_violet/img/hero_sp.jpg"
    },
    {
        title: "Super Smash Bros. Ultimate",
        platform: ["Nintendo Switch"],
        genre: ["Fighting", "Action"],
        releaseYear: 2018,
        developer: "Bandai Namco Studios, Sora Ltd.",
        isMultiplayer: true,
        rating: 93,
        priceUSD: 89.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81Su3JGKtvL.jpg"
    },
    {
        title: "Mario Kart 8 Deluxe",
        platform: ["Nintendo Switch"],
        genre: ["Racing", "Party"],
        releaseYear: 2017,
        developer: "Nintendo EAD",
        isMultiplayer: true,
        rating: 92,
        priceUSD: 69.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/71jZAGKRAQL._AC_UF894,1000_QL80_.jpg"
    },
    {
        title: "Fire Emblem: Three Houses",
        platform: ["Nintendo Switch"],
        genre: ["Tactical RPG", "Strategy"],
        releaseYear: 2019,
        developer: "Intelligent Systems, Koei Tecmo",
        isMultiplayer: false,
        rating: 89,
        priceUSD: 58.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81VouJQ657L.jpg"
    },
    {
        title: "Luigi’s Mansion 3",
        platform: ["Nintendo Switch"],
        genre: ["Action-Adventure", "Puzzle"],
        releaseYear: 2019,
        developer: "Next Level Games",
        isMultiplayer: true,
        rating: 86,
        priceUSD: 19.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81cHm50auZL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        title: "Donkey Kong Country: Tropical Freeze",
        platform: ["Nintendo Switch", "Wii U"],
        genre: ["Platform", "Adventure"],
        releaseYear: 2018,
        developer: "Retro Studios",
        isMultiplayer: true,
        rating: 87,
        priceUSD: 36.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/91GQSDUyPxL.jpg"
    },
    {
        title: "Xenoblade Chronicles 3",
        platform: ["Nintendo Switch"],
        genre: ["RPG", "Action"],
        releaseYear: 2022,
        developer: "Monolith Soft",
        isMultiplayer: false,
        rating: 89,
        priceUSD: 19.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81gj7E+V8GL.jpg"
    },
    {
        title: "Kirby and the Forgotten Land",
        platform: ["Nintendo Switch"],
        genre: ["Platform", "Adventure"],
        releaseYear: 2022,
        developer: "HAL Laboratory",
        isMultiplayer: true,
        rating: 85,
        priceUSD: 89.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81z+7XjYWeL._AC_UF894,1000_QL80_.jpg"
    },
    {
        title: "Bayonetta 3",
        platform: ["Nintendo Switch"],
        genre: ["Action", "Hack and Slash"],
        releaseYear: 2022,
        developer: "PlatinumGames",
        isMultiplayer: false,
        rating: 87,
        priceUSD: 36.99,
        isExclusive: true,
        img: "https://m.media-amazon.com/images/I/81YcjO4b6XL._AC_UF1000,1000_QL80_.jpg"
    }
]


function renderGameList(games) {

    const gameCont = document.getElementById('game-container');
    gameCont.innerHTML = '';

    for (const game of games) {

        const gameCard = document.createElement('div');
        gameCard.classList.add('games-div');
        gameCont.appendChild(gameCard);

        const titleP = document.createElement('h3');
        titleP.appendChild(document.createTextNode(game.title));
        gameCard.appendChild(titleP);

        const platformP = document.createElement('p');
        platformP.appendChild(document.createTextNode('piattaforma: ' + game.platform));
        gameCard.appendChild(platformP);

        const genereP = document.createElement('p');
        genereP.appendChild(document.createTextNode('genere: ' + game.genre));
        gameCard.appendChild(genereP);

        const releaseYearP = document.createElement('p');
        releaseYearP.appendChild(document.createTextNode('anno di uscita: ' + game.releaseYear));
        gameCard.appendChild(releaseYearP);

        const developerP = document.createElement('p');
        developerP.appendChild(document.createTextNode('sviluppatore: ' + game.developer));
        gameCard.appendChild(developerP);

        const isMultiplayerP = document.createElement('p');
        isMultiplayerP.appendChild(document.createTextNode('Multiplayer: ' + (game.isMultiplayer ? "Si" : "No")));
        gameCard.appendChild(isMultiplayerP);

        const ratingP = document.createElement('p');
        ratingP.appendChild(document.createTextNode('rating: ' + game.rating));
        gameCard.appendChild(ratingP);

        const priceSpan = document.createElement('p');
        priceSpan.appendChild(document.createTextNode('prezzo: $' + game.priceUSD));
        gameCard.appendChild(priceSpan);
        
        const isExclusiveP = document.createElement('p');
        isExclusiveP.appendChild(document.createTextNode('isExclusive: ' + (game.isExclusive ? "Si" : "No")));
        gameCard.appendChild(isExclusiveP);

        const gameImg = document.createElement('img');
        gameImg.src = game.img;
        gameCard.appendChild(gameImg);


        gameCont.appendChild(gameCard);

    }
}


renderGameList(nintendoGames);


const orderTitleBtn = document.getElementById('title-order');
const orderPrezzoBtn = document.getElementById('price-order');
const orderRatingBtn = document.getElementById('rating-order');

function compareTitles(g1, g2){
    return g1.title.localeCompare(g2.title);
}

function comparePrice(p1, p2) {
    return p1.priceUSD - p2.priceUSD;
}

function compareRating(r1, r2) {
    return r2.rating - r1.rating;
}

function orderGamesByTitle(){

    nintendoGames.sort(compareTitles);

    renderGameList(nintendoGames);

}

function orderGamesByPrice() {
    nintendoGames.sort(comparePrice);

    renderGameList(nintendoGames);
}

function orderGamesByRating() {
    nintendoGames.sort(compareRating);

    renderGameList(nintendoGames);
}

orderTitleBtn.addEventListener('click', orderGamesByTitle);
orderPrezzoBtn.addEventListener('click', orderGamesByPrice);
orderRatingBtn.addEventListener('click', orderGamesByRating);




/// completare le schede dei giochi rendendole molto belle! (con tutte le proprietà)
/// aggiungere l'ordinamento per prezzo (dal più economico al più caro)
/// aggiungere l'ordinamento per rating (dal rating migliore al peggiore)