const products = [
  {
    name: "ماسكارا الورا مضادة للمياه الورا",
    image: "images/maskara.png",
    price: 140,
    points: ["مضادة للمياه", "سواد فحمي"],
  },
  {
    name: "كريم اساس الورا عالي التغطية",
    image: "images/foundation.jpg",
    price: 140,
    points: ["تغطية كاملة", "دائم وطويل الأمد"],
  },
  {
    name: "حمرة شفاه الورا",
    image: "images/rooj.jpg",
    price: 120,
    points: ["ألوان غنية", "ثبات عالي"],
  },
  {
    name: "حمرة خدود الورا",
    image: "images/blasher.jpg",
    price: 120,
    points: ["سهولة تطبيق", "ثبات عالي"],
  },
  {
    name: "أيشادو الورا",
    image: "images/eyeshadow.png",
    price: 120,
    points: ["ألوان غنية", "ثبات 24/7"],
  },
];

function changeProduct(index) {
  const product = products[index];

  document.getElementById("productImage").src = product.image;
  document.getElementById("productName").innerText = product.name;
  document.getElementById("price").innerText = product.price;

  document.getElementById("point1").innerText = product.points[0];
  document.getElementById("point2").innerText = product.points[1];

  document.querySelectorAll(".menu button").forEach((btn) => {
    btn.classList.remove("active");
  });

  document.querySelectorAll(".menu button")[index].classList.add("active");
}


let currentIndex = 0;

function updateProduct(index) {
  const product = products[index];

  document.getElementById("productImage").src = product.image;
  document.getElementById("productName").innerText = product.name;
  document.getElementById("price").innerText = product.price;
  document.getElementById("point1").innerText = product.points[0];
  document.getElementById("point2").innerText = product.points[1];

  document.querySelectorAll(".menu button").forEach((btn) => {
    btn.classList.remove("active");
  });
  document.querySelectorAll(".menu button")[index].classList.add("active");
}

function nextProduct() {
  currentIndex++;
  if (currentIndex >= products.length) {
    currentIndex = 0;
  }
  updateProduct(currentIndex);
}

function prevProduct() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = products.length - 1;
  }
  updateProduct(currentIndex);
}

function changeProduct(index) {
  currentIndex = index;
  updateProduct(currentIndex);
}


// nav menu
const menuBtn = document.querySelector(".mobile-menu");
const menu = document.querySelector(".main-menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});
