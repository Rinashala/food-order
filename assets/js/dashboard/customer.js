const customerMapChart = document.getElementById("customerChart").getContext("2d")
const customerMapButtons = document.getElementById("customerMapButtons")

let customerChart;
let selectedButton = 'today'

customerMapButtons.addEventListener("click", (e) => {
    const value = e.target.dataset.value 

    if(value === undefined) return;

    selectedButton = value
    renderButtons()
    renderChart()
})

function renderButtons(){
    customerMapButtons.innerHTML = `
     <button data-value='monthly' class="${selectedButton === 'monthly' && 'activeButton'}">Monthly</button>
                <button data-value='weekly' class="${selectedButton === 'weekly' && 'activeButton'}">Weekly</button>
                <button data-value='today' class="${selectedButton === 'today' && 'activeButton'}">Today</button>
    `
}

renderButtons()

function renderChart(){

    if(customerChart) {
        customerChart.destroy()
    }

    customerChart = new Chart(customerMapChart, {
        type: 'bar',
        data: {
            labels: ['4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', 
                     '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', 
                     '25', '26', '27', '28', '29', '30'],
            datasets: [{
                label: selectedButton,
                data: [10, 50, 40, 40, 35, 15, 20, 45, 40, 25, 20, 30, 60, 40, 50, 10, 5, 50, 30, 40, 60, 30, 50, 40, 20, 45, 40],
                backgroundColor: '#3B82F6', 
                borderRadius: 4, 
                barPercentage: 0.5, 
                categoryPercentage: 1.0, 
            }],
            options: {
                responsive: true
            }
        }})

        return customerChart
}

renderChart()