function trendingGames() {
    let trendingList = [
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 28,
            discountPrice: 20,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 44,
            discountPrice: 44,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 64,
            discountPrice: 44,
            image: "./assets/assets/image.webp",
        }, {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 32,
            discountPrice: 32,
            image: "./assets/assets/image.webp",
        }
    ]

    let trendingSection = document.querySelector('.trendingGames')

    let rows = "";

    trendingList.map((game) => {
        rows += `
            <div class="card shadow-lg trending-card rounded-5 ">
                    <div class="card-img-top rounded-5 position-relative w-100">
                        <img src="${game.image}" class="rounded-5 w-100" alt="">
                        <div class="bg-primary position-absolute top-0 end-0 mx-4 my-3 px-3 pt-1 d-flex flex-column justify-content-between align-items-center rounded-4 text-white fw-bold" >
                            <p class="p-0 justify-content-between align-items-center"><del>${game.originalPrice > game.discountPrice ? `$${game.originalPrice}` : ""}</del></p>
                            <p class="p-0 justify-content-between align-items-center"> <b>$45</b> </p>
                        </div>
                    </div>
                    <div class="card-body d-flex justify-content-between align-items-center ">
                        <div>
                            <div class="card-text text-secondary fs-5 fw-bold ">${game.category}</div>
                            <div class="card-title fs-5 fw-bold"><b>${game.name}</b></div>
                        </div>

                        <img src="./assets/assets/cart.svg" class="bg-danger text-white p-3 rounded-circle" alt="">
 
                    </div>
                </div>
        `
    })

    trendingSection.innerHTML = rows
}

function mostPlayedGames() {
    let mostPlayedList = [
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 28,
            discountPrice: 20,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 44,
            discountPrice: 44,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 64,
            discountPrice: 44,
            image: "./assets/assets/image.webp",
        }, {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 32,
            discountPrice: 32,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 32,
            discountPrice: 32,
            image: "./assets/assets/image.webp",
        }, {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 32,
            discountPrice: 32,
            image: "./assets/assets/image.webp",
        }
    ];

    let rows = "";

    let mostPlayedSection = document.querySelector('.mostPLayedGames');

    mostPlayedList.map((game) => {
        rows += `
            <div class="card col-12 gap-2 col-sm-4 col-md-3 col-lg-2 shadow-lg most-played-card rounded-5 ">

                    <div class="card-img-top position-relative w-100">
                        <img src="${game.image}" class="w-100 rounded-5" alt="">
                    </div>

                    <div class=" card-body d-flex flex-column gap-3 justify-content-between align-items-center ">
                        <div class="d-flex flex-column align-items-center">
                            <div class="card-text text-secondary fs-6 fw-bold ">${game.category}</div>
                            <div class="card-title fs-5 fw-bold"><b>${game.name}</b></div>
                        </div>

                        <button class="btn btn-danger fw-bold text-white rounded-pill w-75 mt-2" ><b>EXPLORE </b></button>
 
                    </div>
                </div>
        `
    })


    mostPlayedSection.innerHTML = rows;
}

function topCategoryGames(){
     let topCategoryList = [
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 28,
            discountPrice: 20,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Racing",
            originalPrice: 44,
            discountPrice: 44,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Battle",
            originalPrice: 64,
            discountPrice: 44,
            image: "./assets/assets/image.webp",
        }, {
            name: "Assasin Creed",
            category: "Creative",
            originalPrice: 32,
            discountPrice: 32,
            image: "./assets/assets/image.webp",
        },
        {
            name: "Assasin Creed",
            category: "Action",
            originalPrice: 32,
            discountPrice: 32,
            image: "./assets/assets/image.webp",
        }
    ]; 

    let topCategorySection = document.querySelector('.topCategories')
    let rows = "";

    topCategoryList.map((game) => {
        rows += `
            <div class="card col-12 rounded-5 bg-primary  col-sm-4 col-md-3 col-lg-2 shadow-lg topCategories rounded  ">

                    <div class=" rounded-top-5  bg-primary text-white fw-bold card-body d-flex justify-content-center align-items-center ">
                        <p class="m-0 py-2 px-5 "><b>${game.category}</b></p>
                    </div>

                    <div class=" bg-primary  card-img-bottom rounded-bottom-5  w-100">
                        <img src="${game.image}" class="w-100 rounded-5" alt="">
                    </div>

                </div>
        `
    })

    topCategorySection.innerHTML = rows
}


trendingGames();
mostPlayedGames();
topCategoryGames();