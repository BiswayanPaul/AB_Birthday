const startScreen = document.getElementById("startScreen");
const storyScreen = document.getElementById("storyScreen");
const messageScreen = document.getElementById("messageScreen");

const startBtn = document.getElementById("startBtn");
const storyImage = document.getElementById("storyImage");
const heartsContainer = document.getElementById("hearts");

const storyBg = document.getElementById("storyBg");

const images = [
  "Pictures/1.jpeg",
  "Pictures/2.jpeg",
  "Pictures/3.jpeg",
  "Pictures/4.jpeg",
  "Pictures/5.jpeg",
  "Pictures/6.jpeg",
  "Pictures/7.jpeg",
  "Pictures/8.jpeg",
];

let current = 0;

startBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  storyScreen.classList.add("active");
  startHearts();
});

storyScreen.addEventListener("click", () => {
  current++;
  if (current < images.length) {
    storyImage.src = images[current];
  } else {
    storyScreen.classList.remove("active");
    messageScreen.classList.add("active");
  }
});

function startHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 3 + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
  }, 300);
}
