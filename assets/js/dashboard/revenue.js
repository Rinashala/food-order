const revenueCanvasChart = document.getElementById("revenueCanvas").getContext("2d")

let revenueChart;

function renderRevenueChart(){
    revenueChart = new Chart(revenueCanvasChart, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
            datasets: [
                {
                    label: 'Income',
                    data: [250000, 400000, 600000, 750000, 700000, 500000, 950000, 700000, 500000, 850000, 800000],
                    borderColor: '#2F4CDD', 
                    fill: true,
                    tension: 0.4, 
                    pointRadius: 0, 
                },
                {
                    label: 'Expense',
                    data: [400000, 450000, 400000, 300000, 350000, 300000, 500000, 600000, 400000, 300000, 400000],
                    borderColor: '#B519EC',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                }
            ],
            options: {
                responsive: true,

            }
        }})
}

renderRevenueChart()