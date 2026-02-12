import { CustomersData } from "./customers-data.js";

const tableBody = document.querySelector(".tableBody")
const prevBtn = document.querySelector(".prevBtn")
const nextBtn = document.querySelector(".nextBtn")
const buttons = document.querySelector(".pagesButtons")

let clickedButton = 1;
let clickedCustomerIndex

function renderCustomers() {
    tableBody.innerHTML = '';

    CustomersData.forEach((customer, index) => {
        tableBody.innerHTML += `
         <tr class="${clickedCustomerIndex === index ? "clickedCustomer" : ""}">
              <td>#C-004560</td>
              <td>26 March 2020, 12:42 AM</td>
              <td>${customer.customer_name}</td>
              <td>${customer.location}</td>
              <td>$${customer.total_spent}</td>
              <td class="lastOrder">$${customer.last_order}</td>
              <td class="more-options">
                ${clickedCustomerIndex === index ? `<h4 class="closeBtn">X</h4>` : `<img class="button cursorPointer" data-index="${index}"
                  src="./assets/img/CustomerPageList/more_vertical.png"
                  alt="More Options"
                />`}
                 ${clickedCustomerIndex === index ? `
                    <div class="pop-up dFlex flexDirectionColumn gap20px">
                      <a href="order-detail-page.html"
                        ><p class="viewDetail">View Detail</p></a
                      >
                      <p>Edit</p>
                      <p>Delete</p>
                    </div>
                  ` : ""}
              </td>
            </tr> 
        `;

    });
    document.querySelectorAll(".button").forEach(button => {
        button.addEventListener("click", function() {
            const index = parseInt(this.getAttribute("data-index"));
            clickedCustomerIndex = index;
            renderCustomers();
        });
    });

    document.querySelectorAll(".closeBtn").forEach(closeButton => {
        closeButton.addEventListener("click", function(){
          clickedCustomerIndex = -1
           renderCustomers()
        })
    })
}

renderCustomers()

function renderButtons() {
    buttons.innerHTML = `
        <a  class="${clickedButton === 1 ? "activePage" : ""}" data-index="1">1</a>
        <a  class="${clickedButton === 2 ? "activePage" : ""}" data-index="2">2</a>
        <a  class="${clickedButton === 3 ? "activePage" : ""}" data-index="3">3</a>
        <a  class="${clickedButton === 4 ? "activePage" : ""}" data-index="4">4</a>
    `;
        buttons.addEventListener('click', function(e) {
            const value = e.target.dataset.index 
            if(value === undefined) return;
      
            e.preventDefault();
            clickedButton = parseInt(e.target.dataset.index);
            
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
            renderButtons();
        
    });
}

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