// PRODUCT DATA
const products = [
  {
    name: "Luxury Cushion",
    price: 799,
    category: "decor",
    desc: "Soft premium cushion for your sofa & bed.",
    img: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80"
  },
  {
    name: "Wooden Lamp",
    price: 1499,
    category: "lighting",
    desc: "Elegant wooden lamp for warm ambience.",
    img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80"
  },
  {
    name: "Handmade Vase",
    price: 999,
    category: "decor",
    desc: "Premium handcrafted ceramic vase.",
    img: "https://images.unsplash.com/photo-1525097487452-6278ff080c31?q=80"
  },
  {
    name: "Minimal Coffee Table",
    price: 2499,
    category: "furniture",
    desc: "Modern wooden coffee table.",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80"
  }
];

// DOM ELEMENTS
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// FUNCTION TO DISPLAY PRODUCTS
function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>
    `;

    card.addEventListener("click", () => openModal(p));
    grid.appendChild(card);
  });
}

renderProducts(products);

// SEARCH + FILTER
function applyFilters() {
  const q = searchInput.value.toLowerCase();
  const cat = categoryFilter.value;

  const filtered = products.filter(p =>
    (cat === "all" || p.category === cat) &&
    (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );

  renderProducts(filtered);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

// MODAL
const modal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModal");

function openModal(p) {
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalPrice").textContent = "₹" + p.price;
  modal.style.display = "flex";
}

closeModalBtn.onclick = () => modal.style.display = "none";

window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

// SCROLL TO PRODUCTS
document.getElementById("shopNowBtn").addEventListener("click", () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});