
const products = [
  {id:1,name:"May'on Mini",collection:"Mayon",type:"Digital Compact",price:249,color:"#71845b",description:"A compact everyday camera for simple moments."},
  {id:2,name:"May'on Classic",collection:"Classic",type:"Digital Compact",price:399,color:"#d5c3a0",description:"A retro-inspired camera with a timeless look."},
  {id:3,name:"May'on Travel",collection:"Nature",type:"Digital Compact",price:599,color:"#526b79",description:"A travel-friendly camera for your adventures."},
  {id:4,name:"May'on Creator",collection:"Nature",type:"Vlogging",price:899,color:"#a77d69",description:"Made for videos, creative projects, and content."},
  {id:5,name:"May'on Pro",collection:"Classic",type:"Mirrorless",price:1499,color:"#343b35",description:"A more advanced camera for creative photography."},
  {id:6,name:"May'on Instant",collection:"Heritage",type:"Instant",price:349,color:"#d5a4a0",description:"Capture moments and enjoy instant-style memories."},
  {id:7,name:"May'on Film 35",collection:"Heritage",type:"Film",price:299,color:"#9a795a",description:"A classic film-inspired photography experience."},
  {id:8,name:"May'on Bloom",collection:"Nature",type:"Digital Compact",price:449,color:"#a5a77b",description:"A playful design inspired by tropical flowers."},
  {id:9,name:"May'on Volcano",collection:"Mayon",type:"Digital Compact",price:499,color:"#8b654d",description:"Inspired by the landscapes around Mayon Volcano."},
  {id:10,name:"May'on Heritage",collection:"Heritage",type:"Film",price:549,color:"#79563d",description:"A camera inspired by Filipino art and craftsmanship."},
  {id:11,name:"May'on Creator Plus",collection:"Nature",type:"Vlogging",price:1099,color:"#71845b",description:"More creative flexibility for video projects."},
  {id:12,name:"May'on Mirror",collection:"Classic",type:"Mirrorless",price:1399,color:"#555b5a",description:"A versatile camera for growing photographers."}
];

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("mayonCart")) || [];
} catch {
  cart = [];
}

function saveCart() {
  localStorage.setItem("mayonCart", JSON.stringify(cart));
  updateCartCount();
}

function money(amount) {
  return "AED " + Number(amount).toLocaleString("en-US");
}

// SECTION NAVIGATION

function showSection(sectionId) {
  const sections = document.querySelectorAll(".page-section");

  sections.forEach(section => {
    section.classList.toggle("hidden-section", section.id !== sectionId);
  });

  window.scrollTo({top:0,behavior:"smooth"});

  document.querySelectorAll("#mainNav a").forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + sectionId
    );
  });

  if (sectionId === "cart") renderCart();
  if (sectionId === "shop") renderProducts();
  if (sectionId === "checkout") renderCheckoutTotal();

  const nav = document.getElementById("mainNav");
  if (nav) nav.classList.remove("open");
}

function handleNavigation() {
  const sectionId = location.hash.replace("#","") || "home";
  const validSections = [
    "home","shop","product","customize","cart",
    "checkout","explore","about","contact"
  ];

  showSection(validSections.includes(sectionId) ? sectionId : "home");
}

window.addEventListener("hashchange", handleNavigation);
window.addEventListener("DOMContentLoaded", handleNavigation);

// MOBILE MENU

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// SHOP

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const search = document.getElementById("searchInput").value.toLowerCase();
  const collection = document.getElementById("collectionFilter").value;
  const type = document.getElementById("typeFilter").value;
  const sort = document.getElementById("sortFilter").value;

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.collection.toLowerCase().includes(search);

    const matchesCollection =
      collection === "All" || product.collection === collection;

    const matchesType =
      type === "All" || product.type === type;

    return matchesSearch && matchesCollection && matchesType;
  });

  if (sort === "low") filtered.sort((a,b) => a.price-b.price);
  if (sort === "high") filtered.sort((a,b) => b.price-a.price);

  document.getElementById("resultCount").textContent =
    filtered.length + " cameras found";

  if (!filtered.length) {
    grid.innerHTML = "<p>No cameras found. Try another search.</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-art" style="--camera-color:${product.color}">
        <small>${product.collection.toUpperCase()} COLLECTION</small>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.type} · ${product.description}</p>
        <div class="product-price">${money(product.price)}</div>
        <div class="product-actions">
          <button onclick="addToCart(${product.id})">Add to cart</button>
          <button onclick="viewProduct(${product.id})">View details</button>
        </div>
      </div>
    </article>
  `).join("");
}

["searchInput","collectionFilter","typeFilter","sortFilter"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderProducts);
});

// COLLECTION SHORTCUTS

document.querySelectorAll(".collection-card").forEach(card => {
  card.addEventListener("click", () => {
    const collection = card.dataset.collection;
    document.getElementById("collectionFilter").value = collection;
    document.getElementById("searchInput").value = "";
  });
});

// PRODUCT DETAILS

function viewProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  document.getElementById("productDetail").innerHTML = `
    <div class="detail-layout">
      <div class="detail-art" style="background:${product.color}">
        📷
      </div>
      <div class="detail-copy">
        <p class="eyebrow">${product.collection.toUpperCase()} COLLECTION</p>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <p><strong>Camera type:</strong> ${product.type}</p>
        <p><strong>Price:</strong> ${money(product.price)}</p>
        <p>Available in selected colors. Explore customization options to make your camera your own.</p>
        <button class="button button-dark" onclick="addToCart(${product.id})">Add to cart</button>
        <br><br>
        <a href="#customize" class="text-link">Customize a camera ↗</a>
        <br><br>
        <a href="#shop" class="text-link">← Back to shop</a>
      </div>
    </div>
  `;

  location.hash = "product";
}

// CART

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id && !item.custom);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id:product.id,
      name:product.name,
      price:product.price,
      quantity:1,
      custom:false,
      color:"Original",
      finish:"Original",
      artwork:"None"
    });
  }

  saveCart();
  alert(product.name + " added to your cart!");
}

function updateCartCount() {
  const count = cart.reduce((sum,item) => sum + item.quantity,0);
  document.getElementById("cartCount").textContent = count;
}

function changeQuantity(index,amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index,1);
  }

  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index,1);
  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const summary = document.getElementById("cartSummary");

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty.</h2>
        <p>Looks like you haven't found your camera yet.</p>
        <br>
        <a href="#shop" class="button button-dark">Explore cameras</a>
      </div>
    `;
    summary.style.display = "none";
    return;
  }

  summary.style.display = "block";

  container.innerHTML = cart.map((item,index) => `
    <div class="cart-row">
      <div>
        <h3>${item.name}</h3>
        <p>${item.color || "Original"} · ${item.finish || "Original"}</p>
        <p>${item.artwork && item.artwork !== "None" ? item.artwork : ""}</p>
        <strong>${money(item.price)} each</strong>
      </div>
      <div class="quantity-controls">
        <button onclick="changeQuantity(${index},-1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index},1)">+</button>
      </div>
      <div>
        <strong>${money(item.price * item.quantity)}</strong>
        <br>
        <button class="remove-button" onclick="removeItem(${index})">Remove</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce(
    (sum,item) => sum + item.price * item.quantity,0
  );

  document.getElementById("cartSubtotal").textContent = money(total);
  renderCheckoutTotal();
}

// CUSTOMIZATION

const cameraPrices = {
  "May'on Mini":249,
  "May'on Classic":399,
  "May'on Travel":599,
  "May'on Creator":899,
  "May'on Pro":1499
};

const finishPrices = {
  "Original":0,
  "Simple hand-painted":40,
  "Detailed hand-painted":80,
  "Custom artwork":120
};

const colorValues = {
  "Forest Green":"#294b36",
  "Olive":"#71845b",
  "Sage":"#a5ae8b",
  "Cream":"#e9e1ce",
  "Beige":"#c5a879",
  "Black":"#292b24",
  "White":"#fffdf8",
  "Silver":"#a9b0b3",
  "Brown":"#79563d",
  "Burgundy":"#702d3c",
  "Dusty Pink":"#c89b9c",
  "Lavender":"#a99abf",
  "Sky Blue":"#8bb8d0",
  "Navy":"#263b57",
  "Terracotta":"#bd7456"
};

function updateCustomizer() {
  const model = document.getElementById("customModel").value;
  const color = document.getElementById("customColor").value;
  const finish = document.getElementById("customFinish").value;
  const artwork = document.getElementById("customArtwork").value;

  const total = cameraPrices[model] + finishPrices[finish];

  document.getElementById("customPrice").textContent = money(total);
  document.getElementById("previewCamera").style.setProperty(
    "--camera-color",colorValues[color]
  );

  document.getElementById("previewDescription").textContent =
    color + " · " + finish + " · " + artwork;
}

["customModel","customColor","customFinish","customArtwork"].forEach(id => {
  document.getElementById(id).addEventListener("change",updateCustomizer);
});

document.getElementById("addCustom").addEventListener("click",() => {
  const model = document.getElementById("customModel").value;
  const color = document.getElementById("customColor").value;
  const finish = document.getElementById("customFinish").value;
  const artwork = document.getElementById("customArtwork").value;

  const price = cameraPrices[model] + finishPrices[finish];

  cart.push({
    id:"custom-" + Date.now(),
    name:model,
    price,
    quantity:1,
    custom:true,
    color,
    finish,
    artwork
  });

  saveCart();
  alert("Your customized camera has been added to your cart!");
  location.hash = "cart";
});

// CHECKOUT DEMO

function renderCheckoutTotal() {
  const total = cart.reduce(
    (sum,item) => sum + item.price * item.quantity,0
  );

  const display = document.getElementById("checkoutTotal");
  if (display) display.textContent = "Order total: " + money(total);
}

document.getElementById("checkoutForm").addEventListener("submit",event => {
  event.preventDefault();

  if (!cart.length) {
    alert("Your cart is empty. Add a camera first.");
    location.hash = "shop";
    return;
  }

  const name = document.getElementById("customerName").value;

  document.getElementById("orderMessage").textContent =
    "Thank you, " + name + "! Your demonstration order has been placed.";

  cart = [];
  saveCart();
  document.getElementById("checkoutForm").reset();
  renderCart();
});

// CONTACT DEMO

document.getElementById("contactForm").addEventListener("submit",event => {
  event.preventDefault();

  document.getElementById("contactFeedback").textContent =
    "Thank you for contacting May'on Films! This is a demonstration form.";

  event.target.reset();
});

// INITIALIZE

updateCartCount();
updateCustomizer();
renderProducts();

