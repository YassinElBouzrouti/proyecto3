import './style.css'

const ACCESS_KEY = "0ffscgF-0B7r3YnGY4Zg0BLPw_FdTm0IS54qKEuYf-0"
const photo_input = document.querySelector("#photo_input")
const search_btn = document.querySelector("#search_btn")
const prev_btn = document.querySelector("#prevBtn")
const next_btn = document.querySelector("#nextBtn")

let currentPage=1;
let currentKeyword="";

const getPhotos = async(keyword, pageNum) => {

  currentPage=pageNum;
  currentKeyword=keyword;

  const res = await fetch(`https://api.unsplash.com/search/photos?page=${pageNum}&query=${keyword}&per_page=20&client_id=${ACCESS_KEY}`);
  const data = await res.json();
  mapPhotos(data.results);
}

const mapPhotos = (photos) => {
  const mappedPhotos = photos.map((photo) => ({
    alt: photo.alt_description,
    photo: photo.urls.regular,
    original_photo: photo.urls.raw,
    color: photo.color,
  }))
  printPhotos(mappedPhotos);
}

const printPhotos = (photos) => {
  const container = document.querySelector("#photo_container");
  container.innerHTML = "";

  for (const photo of photos) {
    const li = document.createElement("li");
    li.innerHTML=`
    <a href="${photo.original_photo}" target="_blank">
      <img src="${photo.photo}" alt="${photo.alt}"/>
    `

    container.appendChild(li)
  }
};

search_btn.addEventListener("click", () => {
  getPhotos(photo_input.value);
});

prev_btn.addEventListener("click", () => {
  if (currentPage>1) {
    getPhotos(currentKeyword, currentPage - 1);
  }
});

next_btn.addEventListener("click", () => {
  getPhotos(currentKeyword, currentPage + 1);
});

window.addEventListener("DOMContentLoaded", () => {
  getPhotos("gato gris");
});