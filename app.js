const thumbnailsContainer = document.querySelector(".thumbnails");
const mainImage = document.getElementById("mainImage");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const images = [
  {
    src: "./images/kyoto_1.jpg",
    alt: "The treasure house at To-Ji temple in Kyoto",
  },
  {
    src: "./images/kyoto_3.jpg",
    alt: "Red shrine buildings at Fushimi Inari Taisha in Kyoto",
  },
  { src: "./images/photo_1.jpg", alt: "Osaka Japan city street" },
  { src: "./images/photo_3.jpg", alt: "Sports car in Osaka, Japan" },
  { src: "./images/photo_2.jpg", alt: "Nighttime scene in Osaka, Japan" },
];

let currentIndex = 0;

function updateImage() {
  mainImage.src = images[currentIndex].src;
  mainImage.alt = images[currentIndex].alt;
}

nextBtn.addEventListener("click", function () {
  currentIndex = currentIndex + 1;

  if (currentIndex === images.length) {
    currentIndex = 0;
  }

  updateImage();
});

prevBtn.addEventListener("click", function () {
  currentIndex = currentIndex - 1;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  updateImage();
});

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") {
    nextBtn.click();
  }

  if (e.key === "ArrowLeft") {
    prevBtn.click();
  }
});

for (let i = 0; i < images.length; i++) {
  const thumb = document.createElement("img");
  thumb.src = images[i].src;
  thumb.alt = images[i].alt;

  thumb.addEventListener("click", function () {
    currentIndex = i;
    updateImage();
  });

  thumbnailsContainer.append(thumb);
}

updateImage();
