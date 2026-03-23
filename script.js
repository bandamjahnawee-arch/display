const container = document.querySelector(".container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "❤️";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.top = "60%";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2500);
}

// generate hearts continuously
setInterval(createHeart, 300);