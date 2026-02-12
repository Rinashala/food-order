import {reviews} from "./reviewsData.js";

const slider = document.getElementById("reviewSlider");

function renderReviews() {
  slider.innerHTML = reviews
    .map(
      (review) => `
           <article class="card dFlex justifyContentSpaceBetween">
                    <div class="card-head dFlex">
                      <div class="card-head-left">
                        <img src=${review.image} alt="Dish Image" />
                      </div>
                      <div class="card-head-right dFlex justifyContentSpaceBetween">
                        <h3>${review.dish}</h3>
                        <p class="category">${review.category}</p>
                      </div>
                    </div>
                    <p class="review-text">
                      ${review.review}
                    </p>
                    <div class="profile dFlex alignItemsCenter justifyContentSpaceBetween">
                      <div class="profile-left dFlex">
                        <img src="./assets/img/reviews/placeholder.png" alt="profile" class="profile-img" />
                        <div class="name">
                          <strong>${review.name}</strong><br />
                          <small>${review.role}</small>
                        </div>
                      </div>
                      <div class="rating dFlex alignItemsCenter">
                        <span class="star">★</span>
                        <span class="star-nr">${review.rating}</span>
                      </div>
                    </div>
                  </article>
      `
    )
    .join("");
}

renderReviews();

let index = 0;

document.getElementById("nextBtn").addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateSlider();
  }
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (index < reviews.length - 1) {
    index++;
    updateSlider();
  }
});

function updateSlider() {
  slider.style.transform = `translateX(-${index * 400}px)`;
}
