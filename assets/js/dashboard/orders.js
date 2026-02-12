import {OrdersData} from './dashboard-data.js'

const ordersChartCtx = document.getElementById('ordersChart').getContext('2d');
const ordersButtons = document.getElementById("ordersButtons")
const ordersStatusContainer = document.getElementById("ordersStatusContainer")

let activeButton = 'today'
let ordersChart;

ordersButtons.addEventListener("click", (e) => {
    const value = e.target.dataset.value

    if(value === undefined) return;

    activeButton = value
    renderButtons(activeButton)
    loadOrderChart(activeButton)
})

function renderButtons(){
    ordersButtons.innerHTML = `
     <button  class="${activeButton === 'monthly' && 'activeButton'}" data-value="monthly">Monthly</button>
                <button class="${activeButton === 'weekly' && 'activeButton'}" data-value="weekly">Weekly</button>
                <button class="${activeButton === 'today' && 'activeButton'}" data-value="today">Today</button>
    `
    renderOrdersStatus(activeButton)

}

renderButtons()

function renderOrdersStatus(selectedValue){
    const getStatusData = OrdersData.find((items) => items.selected === selectedValue)
    ordersStatusContainer.innerHTML = `
     <article class="orderStatus">
                <h1 class="fontSize2rem">${getStatusData.on_delivery}</h1>
                <h4 class="fweight500">On Delivery</h4>
              </article>
              <article class="orderStatus">
                <h1 class="fontSize2rem">${getStatusData.delivered}</h1>
                <h4 class="fweight500">Delivered</h4>
              </article>
              <article class="orderStatus">
                <h1 class="fontSize2rem">${getStatusData.canceled}</h1>
                <h4 class="fweight500">Canceled</h4>
              </article>
    `


}

renderOrdersStatus("today")

function loadOrderChart(activeButton){
    const chartData = OrdersData.find(item => item.selected === activeButton)

    if(ordersChart){
        ordersChart.destroy()
    }

   if(chartData) {

     ordersChart = new Chart(ordersChartCtx, {
        type: 'doughnut',
        data: {
            labels: ['Canceled', 'Delivered', 'On Delivery'], 
            datasets: [{
                data: [chartData.canceled, chartData.delivered, chartData.on_delivery], 
                backgroundColor: ['#FFA500', '#4CAF50', '#FF0000'], 
                borderWidth: 5
            },
        ],
        options: {
            responsive: true
        }
        },
    });

    return ordersChart
   }
}

loadOrderChart("today")