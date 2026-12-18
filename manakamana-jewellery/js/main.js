/*
  IMPORTANT SETUP:
  1. Replace WHATSAPP_NUMBER with the shop's WhatsApp number.
  2. Use country code 977 for Nepal. Enter digits only, no + or spaces.
  3. Replace sample products/images in products.js with real shop inventory.
*/
const WHATSAPP_NUMBER = "9779807771010";

const productGrid = document.getElementById("productGrid");
const modal = document.getElementById("productModal");

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderProducts(category = "All") {
  const visibleProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <button class="product-image" type="button" data-product-id="${product.id}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </button>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-meta"><span>${product.category}</span><span>${product.price}</span></div>
        <button class="view-details" type="button" data-product-id="${product.id}">View details ↗</button>
      </div>
    </article>
  `).join("");
}

function openProduct(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;
  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalCategory").textContent = product.category;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalPrice").textContent = product.price;
  document.getElementById("modalWhatsApp").href = whatsappLink(`Hello Manakamana Jewellery, I am interested in: ${product.name}. Please share details, price and availability.`);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProduct() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("filterRow").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.filter);
});

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-product-id]");
  if (button) openProduct(button.dataset.productId);
});

document.getElementById("modalClose").addEventListener("click", closeProduct);
modal.addEventListener("click", event => {
  if (event.target.matches("[data-close-modal]")) closeProduct();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProduct();
});

document.getElementById("whatsappGeneral").href = whatsappLink("Hello Manakamana Jewellery, I would like to know more about your collection.");
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.addEventListener("click", event => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderProducts();
