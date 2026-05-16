const products = [
  {
    name: "Đèn bàn Halo Fold",
    category: "work",
    price: 690000,
    description: "Ánh sáng mềm, gập gọn, hợp bàn làm việc nhỏ.",
    tag: "Work setup",
    tone: "sunset",
  },
  {
    name: "Túi mini Weekender",
    category: "style",
    price: 520000,
    description: "Form vuông gọn, phối đồ dễ, đủ cho một ngày đi chơi.",
    tag: "Weekend carry",
    tone: "olive",
  },
  {
    name: "Tripod Pocket Pro",
    category: "creator",
    price: 340000,
    description: "Tripod nhỏ cho điện thoại, chụp dọc và quay reel ổn định.",
    tag: "Creator kit",
    tone: "ink",
  },
  {
    name: "Khay organizer Clay",
    category: "home",
    price: 280000,
    description: "Khay để kính, nhẫn, tai nghe; nhìn bàn đỡ lộn xộn ngay.",
    tag: "Home edit",
    tone: "clay",
  },
  {
    name: "Bình nước Soft Matte",
    category: "work",
    price: 240000,
    description: "Giữ lạnh tốt, bề mặt nhám, nhìn gọn trong mọi góc chụp.",
    tag: "Desk essential",
    tone: "cream",
  },
  {
    name: "Gương đèn Touch Glow",
    category: "beauty",
    price: 450000,
    description: "Đèn ba chế độ, đủ sáng để skincare hoặc quay cận mặt.",
    tag: "Beauty shelf",
    tone: "sunset",
  },
  {
    name: "Mic cài áo Air Clip",
    category: "creator",
    price: 890000,
    description: "Thu tiếng sạch cho vlog hoặc livestream ngắn bằng điện thoại.",
    tag: "Audio upgrade",
    tone: "ink",
  },
  {
    name: "Nến thơm Olive Smoke",
    category: "home",
    price: 310000,
    description: "Mùi gỗ nhẹ, hợp góc đọc sách hoặc bàn làm việc buổi tối.",
    tag: "Ambient pick",
    tone: "olive",
  },
];

const categories = [
  { key: "all", label: "Tất cả" },
  { key: "work", label: "Work" },
  { key: "style", label: "Style" },
  { key: "creator", label: "Creator" },
  { key: "beauty", label: "Beauty" },
  { key: "home", label: "Home" },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);

const filtersRoot = document.querySelector("#filters");
const productGrid = document.querySelector("#product-grid");

let activeFilter = "all";

function renderFilters() {
  filtersRoot.innerHTML = categories
    .map(
      (item) => `
        <button
          class="filter-chip ${item.key === activeFilter ? "is-active" : ""}"
          type="button"
          data-filter="${item.key}"
        >
          ${item.label}
        </button>
      `,
    )
    .join("");
}

function renderProducts() {
  const visibleProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-art tone-${product.tone}">
            <span class="art-badge">${product.tag}</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <span class="product-price">${formatCurrency(product.price)}</span>
          <div class="product-card-bottom">
            <span class="mini-label">${product.category}</span>
            <a class="product-link" href="#hero">Xem link</a>
          </div>
        </article>
      `,
    )
    .join("");
}

filtersRoot.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");

  if (!filterButton) {
    return;
  }

  activeFilter = filterButton.dataset.filter;
  renderFilters();
  renderProducts();
});

renderFilters();
renderProducts();
