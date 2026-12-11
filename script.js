
/* =====================================
   1. PRODUCTS DATA
===================================== */

const catalog = {
  watches: [
    ["Classic Leather Watch", 120],
    ["Luxury Silver Watch", 250],
    ["Sport Digital Watch", 85],
    ["Minimalist Black Watch", 140],
    ["Smart Fitness Watch", 190],
    ["Elegant Gold Watch", 310],
    ["Chronograph Watch", 220],
    ["Modern Steel Watch", 175],
    ["Premium Smart Watch", 280],
    ["Casual Brown Watch", 95],
    ["Classic Men's Watch", 160],
    ["Rose Gold Watch", 210],
    ["Outdoor Sport Watch", 135],
    ["Luxury Automatic Watch", 450]
  ],

  audio: [
    ["Wireless Headphones", 95],
    ["Premium Bluetooth Headphones", 180],
    ["Wireless Earbuds", 65],
    ["Studio Monitor Headphones", 220],
    ["Portable Bluetooth Speaker", 75],
    ["Noise Cancelling Headphones", 260],
    ["Mini Wireless Speaker", 45],
    ["Gaming Headset", 110],
    ["Premium Earbuds", 150],
    ["Smart Audio Speaker", 130],
    ["Classic Wired Headphones", 35],
    ["Surround Sound Headset", 195],
    ["Portable Music Speaker", 90],
    ["Professional Studio Headphones", 320]
  ],

  phones: [
    ["Smartphone Pro", 650],
    ["Modern Android Phone", 420],
    ["Premium Smartphone", 780],
    ["Compact Smartphone", 350],
    ["5G Smart Phone", 550],
    ["Budget Smartphone", 180],
    ["Large Display Phone", 490],
    ["Camera Smartphone", 720],
    ["Dual SIM Smartphone", 260],
    ["Ultra Slim Phone", 390],
    ["Gaming Smartphone", 850],
    ["Everyday Smartphone", 230],
    ["Flagship Smartphone", 900]
  ],

  cameras: [
    ["Digital Camera", 420],
    ["Professional DSLR Camera", 850],
    ["Mirrorless Camera", 790],
    ["Compact Digital Camera", 250],
    ["Action Camera", 180],
    ["Vintage Film Camera", 310],
    ["Travel Photography Camera", 560],
    ["Professional Camera Lens", 390],
    ["Instant Print Camera", 150],
    ["HD Video Camera", 480],
    ["Outdoor Action Camera", 220],
    ["Studio Camera", 700],
    ["Portable Digital Camera", 330]
  ],

  accessories: [
    ["Wireless Charging Pad", 35],
    ["Premium Laptop Bag", 65],
    ["Phone Protective Case", 20],
    ["USB-C Charging Cable", 12],
    ["Portable Power Bank", 55],
    ["Smart Watch Strap", 18],
    ["Laptop Stand", 45],
    ["Wireless Mouse", 30],
    ["Mechanical Keyboard", 110],
    ["Phone Holder", 15],
    ["Fast Wall Charger", 28],
    ["Bluetooth Adapter", 25],
    ["Multiport USB Hub", 70]
  ]
};


/* =====================================
   2. UNSPLASH IMAGES
===================================== */

const imagePools = {
  watches: [
    "photo-1523275335684-37898b6baf30",
    "photo-1524805444758-089113d48a6d",
    "photo-1524592094714-0f0654e20314",
    "photo-1434056886845-dac89ffe9b56",
    "photo-1508685096489-7aacd43bd3b1"
  ],

  audio: [
    "photo-1505740420928-5e560c06d30e",
    "photo-1484704849700-f032a568e944",
    "photo-1502982720700-bfff97f2ecac",
    "photo-1606220945770-b5b6c2c55bf1",
    "photo-1590658268037-6bf12165a8df"
  ],

  phones: [
    "photo-1511707171634-5f897ff02aa9",
    "photo-1598327105666-5b89351aff97",
    "photo-1512499617640-c74ae3a79d37",
    "photo-1592899677977-9c10ca588bbd",
    "photo-1510557880182-3d4d3cba35a5"
  ],

  cameras: [
    "photo-1516035069371-29a1b244cc32",
    "photo-1510127034890-7e2d2b8e9a1d",
    "photo-1502920917128-1aa500764cbd",
    "photo-1519183071298-a2962be90b8e",
    "photo-1512790182412-b19e6d62bc39"
  ],

  accessories: [
    "photo-1505740420928-5e560c06d30e",
    "photo-1523206489230-c012c64b2b48",
    "photo-1583394838336-acd977736f90",
    "photo-1583863788434-e58a36330cf0",
    "photo-1523275335684-37898b6baf30"
  ]
};


/* =====================================
   3. CATEGORY NAMES
===================================== */

const categoryNames = {
  watches: "Watches",
  audio: "Audio",
  phones: "Phones",
  cameras: "Cameras",
  accessories: "Accessories"
};


/* =====================================
   4. BUILD PRODUCTS
===================================== */

let products = [];
let productId = 1;

Object.entries(catalog).forEach(([category, items]) => {

  items.forEach((item, index) => {

    const imageId =
      imagePools[category][index % imagePools[category].length];

    products.push({
      id: productId++,
      name: item[0],
      price: item[1],
      category: category,
      categoryName: categoryNames[category],

      rating: Number((4 + Math.random()).toFixed(1)),
      reviews: Math.floor(Math.random() * 180) + 20,

      image: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=600&q=80`,

      isNew: index % 4 === 0
    });

  });

});


/* =====================================
   5. DOM ELEMENTS
===================================== */

const productsGrid = document.getElementById("productsGrid");
const productsCount = document.getElementById("productsCount");

const searchInput = document.getElementById("searchInput");
const sortProducts = document.getElementById("sortProducts");

const maxPriceInput = document.getElementById("maxPriceInput");
const priceValue = document.getElementById("priceValue");

const noProducts = document.getElementById("noProducts");

const categoryItems = document.querySelectorAll(".category-item");

let activeCategory = "all";


/* =====================================
   6. RENDER PRODUCTS
===================================== */

function renderProducts(list) {

  productsGrid.innerHTML = "";

  list.forEach(product => {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `

      <div class="product-image">

        ${
          product.isNew
            ? '<span class="product-badge">New</span>'
            : ""
        }

        <span class="product-category">
          ${product.categoryName}
        </span>

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <div class="product-overlay">
          <button class="quick-view" type="button">
            View
          </button>
        </div>

      </div>


      <div class="product-info">

        <h3 class="product-name">
          ${product.name}
        </h3>

        <div class="product-rating">

          <span class="material-symbols-outlined">
            star
          </span>

          ${product.rating}

          <small>
            (${product.reviews} reviews)
          </small>

        </div>


        <div class="product-bottom">

          <span class="product-price">
            $${product.price}
          </span>

          <div class="product-actions">

            <button class="add-cart" type="button">
              Add to Cart
            </button>

            <button class="view-product quick-view" type="button">
              View
            </button>

          </div>

        </div>

      </div>

    `;

    productsGrid.appendChild(card);

  });


  // Empty State
  if (list.length === 0) {

    noProducts.style.display = "block";
    productsGrid.style.display = "none";

  } else {

    noProducts.style.display = "none";
    productsGrid.style.display = "flex";

  }


  // Products Count
  productsCount.textContent = `Showing ${list.length} products`;

}


/* =====================================
   7. UPDATE CATEGORY COUNTS
===================================== */

function updateCategoryCounts() {

  const allCount = document.querySelector(
    '[data-count="all"]'
  );

  allCount.textContent = products.length;


  Object.keys(categoryNames).forEach(category => {

    const count = products.filter(product =>
      product.category === category
    ).length;

    const countElement = document.querySelector(
      `[data-count="${category}"]`
    );

    if (countElement) {
      countElement.textContent = count;
    }

  });

}


/* =====================================
   8. FILTER PRODUCTS
===================================== */

function filterProducts() {

  let filtered = [...products];


  // Category Filter
  if (activeCategory !== "all") {

    filtered = filtered.filter(product =>
      product.category === activeCategory
    );

  }


  // Search Filter
  const searchValue = searchInput.value
    .trim()
    .toLowerCase();

  if (searchValue) {

    filtered = filtered.filter(product =>

      product.name.toLowerCase().includes(searchValue) ||

      product.categoryName.toLowerCase().includes(searchValue)

    );

  }


  // Max Price Filter
  const maxPrice = Number(maxPriceInput.value);

  filtered = filtered.filter(product =>
    product.price <= maxPrice
  );


  // Sorting
  const sortValue = sortProducts.value;

  if (sortValue === "low") {

    filtered.sort((a, b) => a.price - b.price);

  } else if (sortValue === "high") {

    filtered.sort((a, b) => b.price - a.price);

  } else if (sortValue === "rating") {

    filtered.sort((a, b) => b.rating - a.rating);

  }


  renderProducts(filtered);

}


/* =====================================
   9. CATEGORY EVENTS
===================================== */

categoryItems.forEach(item => {

  item.addEventListener("click", () => {

    categoryItems.forEach(category => {
      category.classList.remove("active");
    });

    item.classList.add("active");

    activeCategory = item.dataset.filter;

    filterProducts();

  });

});


/* =====================================
   10. SEARCH EVENT
===================================== */

searchInput.addEventListener("input", () => {

  filterProducts();

});


/* =====================================
   11. SORT EVENT
===================================== */

sortProducts.addEventListener("change", () => {

  filterProducts();

});


/* =====================================
   12. PRICE SLIDER EVENT
===================================== */

maxPriceInput.addEventListener("input", () => {

  priceValue.textContent = `$${maxPriceInput.value}`;

  filterProducts();

});


/* =====================================
   13. PRODUCT BUTTON EVENTS
===================================== */

productsGrid.addEventListener("click", event => {

  // Add To Cart
  const cartButton = event.target.closest(".add-cart");

  if (cartButton) {

    const originalText = cartButton.textContent;

    cartButton.textContent = "Added!";

    cartButton.style.background = "#fa634b";
    cartButton.style.color = "#fff";

    setTimeout(() => {

      cartButton.textContent = originalText;

      cartButton.style.background = "";
      cartButton.style.color = "";

    }, 1000);

  }


  // Quick View
  const viewButton = event.target.closest(".quick-view");

  if (viewButton) {

    const card = viewButton.closest(".product-card");

    const productName = card.querySelector(
      ".product-name"
    ).textContent;

    alert(`Product: ${productName}`);

  }

});


/* =====================================
   14. INITIALIZATION
===================================== */

updateCategoryCounts();

priceValue.textContent = `$${maxPriceInput.value}`;

renderProducts(products);

filterProducts();

