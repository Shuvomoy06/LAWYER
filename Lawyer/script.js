const sidebar = document.getElementById("sidebar");
const menuIcon = document.getElementById("menuToggle");

menuIcon.addEventListener("click", () => {
  sidebar.style.left = "0";
});

let currentIndex = 0;
const slidesPerPage = 4;

function slideRight() {
  const slider = document.getElementById("slider");
  const card = slider.querySelector(".card");
  const cardWidth = card.offsetWidth;
  const gap = 20; // Match your CSS gap
  const totalCards = slider.children.length;

  const maxIndex = Math.ceil(totalCards / slidesPerPage) - 1;

  if (currentIndex < maxIndex) {
    currentIndex++;
    updateSliderTransform(cardWidth + gap);
  }
}

function slideLeft() {
  const slider = document.getElementById("slider");
  const card = slider.querySelector(".card");
  const cardWidth = card.offsetWidth;
  const gap = 20;

  if (currentIndex > 0) {
    currentIndex--;
    updateSliderTransform(cardWidth + gap);
  }
}

function updateSliderTransform(stepWidth) {
  const slider = document.getElementById("slider");
  const shiftAmount = currentIndex * slidesPerPage * stepWidth;
  slider.style.transform = `translateX(-${shiftAmount}px)`;
}

