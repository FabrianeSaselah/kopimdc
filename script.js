/* ================= PARAMETER URL ================= */
function getParameter(param) {
   const urlParams = new URLSearchParams(window.location.search);
   return urlParams.get(param);
}

/* ================= LOAD PAGE ================= */
function loadPage(page) {
   fetch(page + ".html")
      .then(response => response.text())
      .then(data => {
         document.getElementById("content").innerHTML = data;
      })
      .catch(() => {
         document.getElementById("content").innerHTML =
            "<h2>Halaman tidak ditemukan</h2>";
      });
}

/* ================= ACTIVE MENU ================= */
function setActiveMenu(page) {
   const links = document.querySelectorAll("nav a");

   links.forEach(link => {
      link.classList.remove("active");

      if (link.getAttribute("href") === "index.html?p=" + page) {
         link.classList.add("active");
      }
   });
}

/* ================= ON LOAD ================= */
window.onload = function () {
   let page = getParameter("p");

   if (!page) {
      page = "home";
   }

   loadPage(page);
   setActiveMenu(page);
};

/* ================= FILTER ================= */
function filterCoffee(category) {
   const items = document.querySelectorAll(".coffee-item");

   items.forEach(item => {
      const itemCategory = item.getAttribute("data-category");

      if (category === "all") {
         item.style.display = "block";
      } else {
         if (
            itemCategory &&
            itemCategory.toLowerCase() === category.toLowerCase()
         ) {
            item.style.display = "block";
         } else {
            item.style.display = "none";
         }
      }
   });
}

/* ================= NAVIGASI ================= */
function goToPage(page) {
   window.location.href = "index.html?p=" + page;
}

/* ================= MODAL ================= */
let images = [];
let currentIndex = 0;

/* 🔥 UPDATE GAMBAR */
function updateImage() {
   const img = document.getElementById("modal-img");

   if (!images || images.length === 0) return;

   img.style.opacity = 0;

   setTimeout(() => {
      img.src = images[currentIndex];
      img.style.opacity = 1;
   }, 200);
}

function showDetail(name, desc, imgs, location, rating) {
   const modal = document.getElementById("modal");

   modal.classList.add("show");
   document.body.classList.add("modal-open");

   /* HANDLE ARRAY / STRING */
   if (Array.isArray(imgs)) {
      images = imgs;
   } else if (typeof imgs === "string") {
      images = [imgs];
   } else {
      images = ["assets/default.jpg"];
   }

   currentIndex = 0;

   updateImage();

   document.getElementById("modal-title").innerText = name;
   document.getElementById("modal-desc").innerText = desc;
   document.getElementById("modal-location").innerText = "📍 " + location;
   document.getElementById("modal-rating").innerText = "⭐ " + rating;

   document.getElementById("map-link").href =
      "https://www.google.com/maps/search/" +
      encodeURIComponent(location);
}

function closeModal() {
   const modal = document.getElementById("modal");

   modal.classList.remove("show");
   document.body.classList.remove("modal-open");
}

/* ================= SLIDER ================= */
function nextImage(event) {
   event.stopPropagation();

   if (!images || images.length === 0) return;

   currentIndex = (currentIndex + 1) % images.length;

   updateImage();
}

function prevImage(event) {
   event.stopPropagation();

   if (!images || images.length === 0) return;

   currentIndex =
      (currentIndex - 1 + images.length) % images.length;

   updateImage();
}

/* ================= KLIK LUAR MODAL ================= */
function outsideClick(event) {
   const modalContent = document.querySelector(".modal-content");

   if (!modalContent.contains(event.target)) {
      closeModal();
   }
}

/* ================= NAVBAR MOBILE ================= */
document.addEventListener("DOMContentLoaded", function () {
   const toggle = document.getElementById("menu-toggle");
   const nav = document.getElementById("nav-menu");

   if (toggle && nav) {
      toggle.addEventListener("click", () => {
         nav.classList.toggle("active");
      });
   }
});

/* ================= AUTO CLICK CARD ================= */
document.addEventListener("click", function (e) {
   const card = e.target.closest(".coffee-item");

   if (!card) return;

   const name = card.dataset.name;
   const desc = card.dataset.desc;
   const imgs = card.dataset.imgs.split(",");
   const location = card.dataset.location;
   const rating = card.dataset.rating;

   showDetail(name, desc, imgs, location, rating);
});