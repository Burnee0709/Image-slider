document.addEventListener("DOMContentLoaded", () => {
  const images = [
    "image/787744.png",
    "image/8727924.jpg",
    "image/FOusxZpXMAEt75L.jpeg",
    "image/kakashi-susanoo-vk91s24zjoxncro3.jpg",
    "image/R.png",
  ];
  let currentIndex = 0;
  const mainImage = document.getElementById("main-image");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("previous");
  function updateImage() {
    mainImage.src = images[currentIndex];
  }
  nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= images.length) {
      currentIndex = 0;
    }
    updateImage();
  });
  prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = images.length - 1;
    }
    updateImage();
  });
  setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
  }, 3000);
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
  });
});
