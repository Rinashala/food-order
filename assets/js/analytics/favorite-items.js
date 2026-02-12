import {favoritesItemsData} from './analytics-data.js'

const favoriteItems = document.getElementById("favoriteItems")
const filterFavoriteItems = document.getElementById("filterFavoriteItems")
const favoriteItemsButtons = document.getElementById("filterFavoriteItems")

let activeButton;

function renderButtons(activeButton = 'today'){
    favoriteItemsButtons.innerHTML = ` <p id="week" class="${activeButton === 'monthly' && 'activeFavoriteButton'}" data-value="monthly">Monthly</p>
                                        <p id="week" class="${activeButton === 'weekly' && 'activeFavoriteButton'}" data-value="weekly">Weekly</p>
                                        <p id="today" class="${activeButton === 'today' && 'activeFavoriteButton'}" data-value="today">Today</p>`
}

renderButtons()

favoriteItemsButtons.addEventListener("click", (e) => {
    if(e.target.dataset.value === undefined) return;
    activeButton = e.target.dataset.value
    renderButtons(activeButton)
})

filterFavoriteItems.addEventListener("click", (e) => {
    const value = e.target.dataset.value 

    const filteredItems = favoritesItemsData.filter((item) => item.selected === value)

    if(value === undefined) return;

    renderItems(filteredItems)

})


function renderItems(items = true){

    favoriteItems.innerHTML = ''
    items.map((item) => {
        favoriteItems.innerHTML += `
        <div class="menu  alignItemsCenter dGrid justifyContentCenter">
                                    <div class="menu-item">
                                        <img src="assets/img/analytics/placeholder1.png" alt="placeholder-img">
                                        <br>
                                        <p>Mozarella Pizza with <br> Random Topping</p>
                                    </div>
                                    <div class="rating dFlex gap20px">
                                        <img src="assets/img/analytics/rating.png" alt="rating-img">
                                        <p>(454 revies)</p>
                                    </div>
                                    <div class="likes gap10px justifyContentCenter dFlex alignItemsCenter">
                                        <img src="assets/img/analytics/heart.png" alt="heart-img" width="24px"
                                            height="24px">
                                        <p>256k Like it</p>
                                    </div>
                                </div>
        `
    })
}

renderItems(favoritesItemsData.filter((item) => item.selected === 'today'))