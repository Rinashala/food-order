const analyticsOrderChart = document.getElementById("analyticsOrdersChart").getContext("2d")
const salesTextContainer = document.getElementById("dataSales")
const buttons = document.getElementById("buttons")

let selectedButton = 'monthly';

let ordersData = 
    {
       
        monthly: {
            total: 260.000,
            avg: 1200
        },
        weekly: {
            total:145.000,
            avg: 1000
        },
        daily: {
            total: 10.000,
            avg: 3000
        }
    }


let orderChart;

function renderDataText(){
    salesTextContainer.innerHTML = ''
    salesTextContainer.innerHTML = `
     <div class="ordersStats">
                                    <figure class=" dFlex gap10px textAlignCenter">
                                        <img src="./assets/img/analytics/chart.png" alt="" width="20px">
                                        <h4>${ordersData[selectedButton].total}</h4>
                                    </figure>
                                    <p>Total Sales</p>
                                </div>
                                <div>
                                    <figure class="dFlex gap10px textAlignCenter ">
                                        <img src="./assets/img/analytics/chart.png" alt="" width="20px">
                                        <h4>${ordersData[selectedButton].avg}</h4>
                                    </figure>
                                    <p>Avg.Sales per day</p>
                                </div>
    `
}

renderDataText()

buttons.addEventListener("click", (e) => {
    const value = e.target.dataset.value
    if(value === undefined) return;
    selectedButton = value
    renderButtons()
    renderDataText()
    renderOrderChart()
    
})

function renderButtons(){
    buttons.innerHTML = `
    <p   class="${selectedButton === 'monthly' && "activeButton"}" data-value='monthly'>Monthly</p>
                                <p class="${selectedButton === 'weekly' && "activeButton"}" id="week-day" data-value='weekly'>Weekly</p>
                                <p class="${selectedButton === 'daily' && "activeButton"}" id="week-day" data-value='daily'>Daily</p>
    `
}

renderButtons()

function renderOrderChart(){
    if(orderChart){
        orderChart.destroy()
    }
    orderChart = new Chart(analyticsOrderChart, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
            datasets: [{
                label: 'Orders',
                data: [600, 500, 400, 800, 700, 450, 500, 650, 300, 250, 300],
                fill: true,
                backgroundColor: '#2F4CDD',
                borderColor: 'blue',
                borderWidth: 3,
            }]
        },
        options: {
            responsive: true
        }
    }); 

    return orderChart
}

renderOrderChart()