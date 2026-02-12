import {mostSellingItemsData} from './analytics-data.js'
const sellingItemsContainer = document.getElementById("sellingItems")
const sellingItemsButtons = document.getElementById("sellingItemsButtons")

let activeButton = 'today'

function renderButtons(){
    
sellingItemsButtons.innerHTML = ` <p id="week" class="${activeButton === 'monthly' && 'activeFavoriteButton'}" data-value="monthly">Monthly</p>
                                        <p id="week" class="${activeButton === 'weekly' && 'activeFavoriteButton'}" data-value="weekly">Weekly</p>
                                        <p id="today" class="${activeButton === 'today' && 'activeFavoriteButton'}" data-value="today">Today</p>`
}

renderButtons()

sellingItemsButtons.addEventListener("click", (e) => {
    const value = e.target.dataset.value 
    if(value === undefined) return;
    activeButton = value
    const filteredItems = mostSellingItemsData.filter((items) => items.selected === value)
    renderButtons(activeButton)
    renderItems(filteredItems)
})

function renderItems(items){
    sellingItemsContainer.innerHTML = ''
    items.map((item) => {
        sellingItemsContainer.innerHTML += `
        <div class="selling-menu dFlex justifyContentSpaceBetween padding20px">
                                <div class="selling dFlex gap20px">
                                    <img src="assets/img/analytics/placeholder.png" alt="placeholder-img">
                                    <div class="menu-minutes">
                                        <div class="serving-menu">
                                            <h3>${item.title}</h3>
                                            <p id="food">${item.food}</p>
                                            <div class="serving-minutes">
                                                <p>${item.serving}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="prices dFlex alignItemsCenter fweight600 gap10px">
                                    <p id="price-category">$${item.price}</p>
                                    <img src="assets/img/analytics/three-dots.png" alt="dots-image" width="20px"
                                        height="20px">
                                </div>
                            </div>
        `
    })

}

renderItems(mostSellingItemsData.filter(it => it.selected === 'today'))