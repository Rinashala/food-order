import { reviews } from "./reviewsData.js";
import { generateStars } from "./othersReview.js";

reviews.sort((a, b) => new Date(b.date) - new Date(a.date));

let currentIndex = 0;

function displayReview(index) {
  const review = reviews[index];
  document.getElementById("reviewContent").innerHTML = ''
  document.getElementById("reviewContent").innerHTML = `
         <div class="review-content dFlex" id="reviewContent">      
                  <div class="review-left dFlex">
                    <img src="./assets/img/reviews/placeholder.png" alt="profile" class="profile-img" />
                    <div>
                      <h3>${review.name}</h3>
                      <p>${review.role}</p>
                    </div>
                  </div>
                  <p>
                    ${review.dish}
                  </p>
      
                  <p>
                    Fast, professional and friendly service, we ordered the six course
                    tasting menu and every dish was spectacular
                  </p>
                  <div class="tags dFlex">
                    ${review.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                  </div>
      
                </div>
                
    `;

  document.getElementById("ratingValue").textContent = review.rating.toFixed(1);
  document.getElementById("starsDisplay").innerHTML = generateStars(
    review.rating
  );

}

document.getElementById("nextNewReview").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % reviews.length;
  displayReview(currentIndex);
});

document.getElementById("prevNewReview").addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex = (currentIndex - 1) % reviews.length;
  } else {
    currentIndex = currentIndex % reviews.length;
  }

  displayReview(currentIndex);
});

displayReview(currentIndex);
