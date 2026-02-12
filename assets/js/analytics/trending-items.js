import {trendingItemsData} from './analytics-data.js'

const selectTrending = document.getElementById("selectTrending")
const trendingItems = document.getElementById("trending-items")


selectTrending.addEventListener("change", (e) => {
    const selectedOption = e.target.value 
    if(selectedOption === 'monthly') {
        const filteredItems = trendingItemsData.filter((items) => !items.item_weekly_selected)
        renderItems(filteredItems)

    }

    else if(selectedOption === 'weekly') {
        const filteredItems = trendingItemsData.filter((item) => item.item_weekly_selected)
        renderItems(filteredItems)

    } else {
        renderItems(trendingItemsData)
    }
})
function renderItems(items){

    trendingItems.innerHTML = ''
    items?.map((item,i) => {
        trendingItems.innerHTML += `
        <div class="trending-menu dGrid justifyContentSpaceBetween gap20px">
                                <p class="ranking ">#${i + 1}</p>
                                <div class="dFlex  gap20px">
                                    <img src=" assets/img/analytics/placeholder.png" alt="img" width="87px" height="87px">
                                    <div class="trending-food dFlex">
                                        <p class="food-name fweight600">${item.item_name}</p>
                                        <div class="dFlex gap20px">
                                            <p class="price">$${item.item_price}</p>
                                            <p class="category">${item.item_category}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="sales dFlex alignItemsCenter">
                                    <div class=" dFlex alignItemsCenter gap10px">
                                        <img src="assets/img/analytics/graph1.png" alt="graph-img">
                                        <p class="sales-count fweight600">${item.item_sales}</p>
                                    </div>
                                    <p class="sales-percentage">Sales (${item.item_sale_percentage}%)</p>
                                </div>
                            </div>
        `
    })

}

renderItems(trendingItemsData)

