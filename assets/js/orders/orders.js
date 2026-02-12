const tableBody = document.getElementById("tableBody")
import {ordersData} from './orders-data.js'

const buttons = document.querySelector(".pagesButtons")
const prevBtn = document.querySelector(".prevBtn")
const nextBtn = document.querySelector(".nextBtn")

let clickedOrder = null;
let clickedButton = 1;

function renderButtons() {
    buttons.innerHTML = `
        <a href="#" class="${clickedButton === 1 ? "activePage" : ""}" data-index="1">1</a>
        <a href="#" class="${clickedButton === 2 ? "activePage" : ""}" data-index="2">2</a>
        <a href="#" class="${clickedButton === 3 ? "activePage" : ""}" data-index="3">3</a>
        <a href="#" class="${clickedButton === 4 ? "activePage" : ""}" data-index="4">4</a>
    `;
       
}

buttons.addEventListener('click', function(e) {
       
    e.preventDefault();
    clickedButton = Number(e.target.dataset.index);
    renderButtons();
    if(clickedButton === 4) {
        nextBtn.style.backgroundColor = '#969BA0';
        prevBtn.style.backgroundColor = '#2F4CDD';
    } else if(clickedButton === 1) {
        prevBtn.style.backgroundColor = '#969BA0';
        nextBtn.style.backgroundColor = '#2F4CDD';
    } else {
        nextBtn.style.backgroundColor = '#2F4CDD';
        prevBtn.style.backgroundColor = '#2F4CDD'
    }
    

});

renderButtons()

nextBtn.addEventListener("click", function() {
    if (clickedButton < 4) {  
        clickedButton++;
        
        prevBtn.style.backgroundColor = '#2F4CDD';
        if (clickedButton === 4) {
            nextBtn.style.backgroundColor = '#969BA0';
        } else {
            nextBtn.style.backgroundColor = '#2F4CDD';
        }
        
        renderButtons();
    }
});

prevBtn.addEventListener("click", function() {
    if (clickedButton > 1) { 
        clickedButton--;
        
        nextBtn.style.backgroundColor = '#2F4CDD';
        if (clickedButton === 1) {
            prevBtn.style.backgroundColor = '#969BA0';
        } else {
            prevBtn.style.backgroundColor = '#2F4CDD';
        }
        
        renderButtons();
    }
});



function renderTableContent() {
    tableBody.innerHTML = "";

    ordersData.forEach((order, index) => {
        tableBody.innerHTML += `
           <tr class='${index === clickedOrder ? "clickedOrder" : ""}' data-index="${index}">
            <td><a href="order-detail-page.html">#${order.order_id}</a></td>
            <td>${order.date}</td>
            <td>${order.customer_name}</td>
            <td>${order.location}</td>
            <td>${order.amount}$</td>
            <td class="relative">
                <div class="${order.class} orderStatus">${order.status}</div>
                ${index === clickedOrder ? renderClickedPopUp() : ""}
            </td>
            <td>
                ${index === clickedOrder 
                    ? `<h4 class="closeBtn cursorPointer">X</h4>` 
                    : `<img src="./assets/img/CustomerPageList/more_vertical.png" alt="more" class="cursorPointer moreBtn" data-index="${index}"/>`
                }
            </td>
           </tr>
        `;
    });

    const moreButtons = tableBody.querySelectorAll('.moreBtn');

    moreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            clickedOrder = index;
            renderTableContent(); 
        });
    });

    const closeButtons = tableBody.querySelectorAll('.closeBtn');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            clickedOrder = null;
            renderTableContent(); 
        });
    });
}


renderTableContent();

function renderClickedPopUp(){
    return `<div class="orderContainer">
                  <div class="newOrder orderStatus">New Order</div>
                  <div class="checkOrder">
                    <div class="acceptOrder dFlex gap10px alignItemsCenter">
                      <img
                        src="./assets/img/check-circle.png"
                        width="20px"
                        height="20px"
                      />
                      <p class="acceptText">Accept Order</p>
                    </div>
                    <div class="acceptOrder dFlex gap10px alignItemsCenter">
                      <img
                        src="./assets/img/x-circle 1.png"
                        width="20px"
                        height="20px"
                      />
                      <p>Reject Order</p>
                    </div>
                  </div>
                </div>`
}


