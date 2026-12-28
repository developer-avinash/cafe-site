/* ==========================================================================
   BREW & BLOOM — Interactive Frontend Script (Vanilla JavaScript)
   Easily editable configuration objects at the top of this file.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   1. EDITABLE CAFÉ CONFIGURATION
   Update these placeholder details before launching for a real business.
   -------------------------------------------------------------------------- */
const CAFE_CONFIG = {
  brandName: "BREW & BLOOM",
  tagline: "A Little Pause. A Lot of Flavor.",
  currencySymbol: "₹",
  address: "Configurable Demo Location — Update address in js/script.js",
  phone: "+00 (000) 000-0000 (Demo Placeholder)",
  email: "hello@brewandbloom.example",
  hoursWeekday: "Mon – Fri: 8:00 AM – 9:30 PM",
  hoursWeekend: "Sat – Sun: 8:30 AM – 10:30 PM",
  hoursSummary: "Mon–Sun: 8:00 AM – 10:00 PM",
  // Leave blank to show the clean placeholder card instead of an unverified map.
  googleMapsEmbedUrl: "",
  googleMapsDirectionsUrl: ""
};

/* --------------------------------------------------------------------------
   2. EDITABLE MENU DATA (17 Items Across 4 Categories)
   -------------------------------------------------------------------------- */
const MENU_ITEMS = [
  // COFFEE
  {
    id: "coffee-espresso",
    name: "Espresso",
    category: "Coffee",
    price: 180,
    description: "Rich single-origin double shot with velvety golden crema and notes of toasted cocoa.",
    image: "assets/images/menu-espresso.jpg"
  },
  {
    id: "coffee-cappuccino",
    name: "Cappuccino",
    category: "Coffee",
    price: 240,
    description: "Balanced espresso folded under airy microfoam with a whisper of warm cinnamon.",
    image: "assets/images/menu-cappuccino.jpg"
  },
  {
    id: "coffee-latte",
    name: "Café Latte",
    category: "Coffee",
    price: 260,
    description: "Smooth double espresso crowned with silky steamed milk and delicate tulip art.",
    image: "assets/images/menu-latte.jpg"
  },
  {
    id: "coffee-americano",
    name: "Americano",
    category: "Coffee",
    price: 210,
    description: "Clean, aromatic espresso lengthened over hot spring water for a crisp morning sip.",
    image: "assets/images/menu-espresso.jpg"
  },
  {
    id: "coffee-mocha",
    name: "Mocha",
    category: "Coffee",
    price: 290,
    description: "Velvety dark chocolate melted into fresh espresso and finished with steamed milk.",
    image: "assets/images/menu-hot-chocolate.jpg"
  },

  // NON-COFFEE
  {
    id: "noncoffee-hot-chocolate",
    name: "Hot Chocolate",
    category: "Non-Coffee",
    price: 270,
    description: "Slow-whisked couverture cocoa topped with soft whipped cream and cocoa dusting.",
    image: "assets/images/menu-hot-chocolate.jpg"
  },
  {
    id: "noncoffee-iced-tea",
    name: "Iced Tea",
    category: "Non-Coffee",
    price: 200,
    description: "Small-batch brewed black tea poured over crystal ice with a hint of citrus blossom.",
    image: "assets/images/menu-lemonade.jpg"
  },
  {
    id: "noncoffee-lemonade",
    name: "Classic Lemonade",
    category: "Non-Coffee",
    price: 190,
    description: "Fresh-squeezed lemon juice, gentle cane syrup, sparkling fizz, and fragrant rosemary.",
    image: "assets/images/menu-lemonade.jpg"
  },
  {
    id: "noncoffee-fruit-cooler",
    name: "Fresh Fruit Cooler",
    category: "Non-Coffee",
    price: 230,
    description: "Chilled seasonal orchard fruit refresher served tall with crushed ice and herbs.",
    image: "assets/images/offer-iced.jpg"
  },

  // FOOD
  {
    id: "food-veg-sandwich",
    name: "Veg Sandwich",
    category: "Food",
    price: 310,
    description: "Toasted artisan bread layered with garden greens, ripe tomato, cucumber, and herb spread.",
    image: "assets/images/menu-grilled-cheese.jpg"
  },
  {
    id: "food-grilled-cheese",
    name: "Grilled Cheese Sandwich",
    category: "Food",
    price: 340,
    description: "Golden butter-crusted sourdough packed with aged cheddar, mozzarella, and fresh thyme.",
    image: "assets/images/menu-grilled-cheese.jpg"
  },
  {
    id: "food-classic-burger",
    name: "Classic Burger",
    category: "Food",
    price: 390,
    description: "House-seasoned patty on a warm brioche bun with crisp lettuce, tomato, and melted cheddar.",
    image: "assets/images/menu-burger.jpg"
  },
  {
    id: "food-garlic-bread",
    name: "Garlic Bread",
    category: "Food",
    price: 220,
    description: "Oven-warm country loaf brushed with roasted garlic herb butter and sea salt flakes.",
    image: "assets/images/offer-combo.jpg"
  },
  {
    id: "food-pasta",
    name: "Pasta",
    category: "Food",
    price: 420,
    description: "Al dente penne tossed in a silky herb cream sauce with shaved parmesan and fresh basil.",
    image: "assets/images/menu-burger.jpg"
  },

  // DESSERTS
  {
    id: "dessert-brownie",
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 240,
    description: "Warm, fudgy dark chocolate square with a delicate crackle top and cocoa finish.",
    image: "assets/images/menu-hot-chocolate.jpg"
  },
  {
    id: "dessert-cheesecake",
    name: "Cheesecake",
    category: "Desserts",
    price: 320,
    description: "Silky baked cream cheesecake over a buttery biscuit crust with gentle caramel drizzle.",
    image: "assets/images/offer-combo.jpg"
  },
  {
    id: "dessert-pastry",
    name: "Chocolate Pastry",
    category: "Desserts",
    price: 260,
    description: "Soft layered cocoa sponge folded with whipped ganache for an indulgent afternoon treat.",
    image: "assets/images/menu-hot-chocolate.jpg"
  }
];

/* --------------------------------------------------------------------------
   3. EDITABLE SPECIAL OFFERS
   -------------------------------------------------------------------------- */
const SPECIAL_OFFERS = [
  {
    id: "offer-combo",
    tag: "Morning Pairing",
    title: "Coffee & Croissant Combo",
    description: "Pair any hot classic cappuccino or latte with a freshly baked, flaky butter croissant.",
    price: 380,
    note: "Available daily till 12 PM",
    image: "assets/images/offer-combo.jpg",
    cartItemId: "coffee-cappuccino"
  },
  {
    id: "offer-weekend-dessert",
    tag: "Weekend Treat",
    title: "Weekend Dessert Special",
    description: "Enjoy a warm dark chocolate brownie paired with our velvety house hot chocolate.",
    price: 440,
    note: "Sat & Sun special",
    image: "assets/images/menu-hot-chocolate.jpg",
    cartItemId: "dessert-brownie"
  },
  {
    id: "offer-iced-coffee",
    tag: "House Favorite",
    title: "Signature Iced Coffee",
    description: "Slow-dripped espresso poured over chilled milk and crystal ice with a hint of caramel.",
    price: 270,
    note: "All-day refresher",
    image: "assets/images/offer-iced.jpg",
    cartItemId: "coffee-latte"
  }
];

/* --------------------------------------------------------------------------
   4. EDITABLE GALLERY IMAGES
   -------------------------------------------------------------------------- */
const GALLERY_ITEMS = [
  {
    src: "assets/images/hero-cafe.jpg",
    caption: "Warm oak tables and morning light across our main room",
    category: "Interior",
    wide: true
  },
  {
    src: "assets/images/story-barista.jpg",
    caption: "Barista pouring silky latte art at the dark walnut bar",
    category: "Craft",
    wide: false
  },
  {
    src: "assets/images/menu-cappuccino.jpg",
    caption: "Morning cappuccino with delicate rosetta microfoam",
    category: "Coffee Bar",
    wide: false
  },
  {
    src: "assets/images/offer-combo.jpg",
    caption: "Butter croissant baked fresh every morning",
    category: "Bakehouse",
    wide: false
  },
  {
    src: "assets/images/story-interior.jpg",
    caption: "Our quiet sunlit corner with travertine & olive branches",
    category: "Ambience",
    wide: false
  },
  {
    src: "assets/images/menu-grilled-cheese.jpg",
    caption: "Golden toasted sourdough grilled cheese from the kitchen",
    category: "Kitchen",
    wide: false
  },
  {
    src: "assets/images/menu-hot-chocolate.jpg",
    caption: "Rich dark cocoa topped with softly whipped cream",
    category: "Desserts & Cocoa",
    wide: false
  },
  {
    src: "assets/images/offer-iced.jpg",
    caption: "Signature iced latte poured over crystal ice",
    category: "Cold Bar",
    wide: true
  },
  {
    src: "assets/images/menu-lemonade.jpg",
    caption: "Sparkling classic lemonade with fresh rosemary",
    category: "Refreshers",
    wide: false
  },
  {
    src: "assets/images/menu-latte.jpg",
    caption: "Velvety tulip latte served warm in stoneware",
    category: "Signature Pour",
    wide: false
  }
];

/* --------------------------------------------------------------------------
   5. SAMPLE / DEMO CUSTOMER REVIEWS
   Clearly labeled as sample content — replace with real reviews later.
   -------------------------------------------------------------------------- */
const REVIEWS_DATA = [
  {
    name: "Sample Guest A",
    tag: "Demo Review",
    rating: 5,
    quote: "Such a calm, beautifully lit space. The cappuccino was balanced and velvety, and the butter croissant arrived still warm from the oven."
  },
  {
    name: "Sample Guest B",
    tag: "Demo Review",
    rating: 5,
    quote: "My favorite corner for unhurried weekend mornings. Thoughtful music, handmade ceramic cups, and friendly service that never rushes you."
  },
  {
    name: "Sample Guest C",
    tag: "Demo Review",
    rating: 5,
    quote: "The sourdough grilled cheese and signature iced latte are an effortless pairing. Feels warm, refined, and genuinely welcoming."
  }
];

/* --------------------------------------------------------------------------
   6. STATE & UTILITIES
   -------------------------------------------------------------------------- */
const CART_STORAGE_KEY = "brew_bloom_demo_cart_v1";
let cart = loadCart();
let activeCategory = "All";
let activeLightboxIndex = 0;

function formatPrice(amount) {
  return `${CAFE_CONFIG.currencySymbol}${Number(amount).toLocaleString("en-IN")}`;
}

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Gracefully ignore storage quota / privacy mode errors
  }
}

function getMenuItemById(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("out");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

function generateRef(prefix) {
  const code = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${code}`;
}

/* --------------------------------------------------------------------------
   7. CONFIG HYDRATION (Contact & Hours)
   -------------------------------------------------------------------------- */
function hydrateConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (CAFE_CONFIG[key]) {
      el.textContent = CAFE_CONFIG[key];
    }
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Only embed Google Maps if a real URL is configured
  const mapContainer = document.getElementById("mapContainer");
  if (mapContainer && CAFE_CONFIG.googleMapsEmbedUrl) {
    mapContainer.innerHTML = `<iframe src="${CAFE_CONFIG.googleMapsEmbedUrl}" width="100%" height="100%" style="border:0;min-height:400px;" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="BREW &amp; BLOOM Location Map"></iframe>`;
  }
}

/* --------------------------------------------------------------------------
   8. RENDER MENU, OFFERS, GALLERY & REVIEWS
   -------------------------------------------------------------------------- */
function renderMenu(category = "All") {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const items = category === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === category);

  grid.innerHTML = items.map((item, idx) => `
    <article class="menu-card" style="animation-delay: ${Math.min(idx * 40, 280)}ms">
      <div class="menu-card-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="menu-category-pill">${item.category}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3 class="menu-card-title">${item.name}</h3>
          <span class="menu-card-price">${formatPrice(item.price)}</span>
        </div>
        <p class="menu-card-desc">${item.description}</p>
        <div class="menu-card-footer">
          <button type="button" class="add-to-cart-btn" data-add-id="${item.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderOffers() {
  const grid = document.getElementById("offersGrid");
  if (!grid) return;

  grid.innerHTML = SPECIAL_OFFERS.map((offer) => `
    <article class="offer-card reveal">
      <div class="offer-media">
        <img src="${offer.image}" alt="${offer.title}" loading="lazy" />
        <span class="offer-tag">${offer.tag}</span>
      </div>
      <div class="offer-body">
        <h3>${offer.title}</h3>
        <p>${offer.description}</p>
        <div class="offer-footer">
          <div class="offer-price-wrap">
            <span class="offer-price">${formatPrice(offer.price)}</span>
            <span class="offer-note">• ${offer.note}</span>
          </div>
          <button type="button" class="btn btn-outline-dark" data-add-offer-id="${offer.id}" style="padding:8px 16px;font-size:0.82rem;">
            Add Pairing
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  grid.innerHTML = GALLERY_ITEMS.map((item, index) => `
    <button
      type="button"
      class="gallery-item reveal ${item.wide ? "gallery-wide" : ""}"
      data-gallery-index="${index}"
      aria-label="View photo: ${item.caption}"
    >
      <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      <span class="gallery-caption-overlay">
        <span>${item.category}</span>
        <strong>${item.caption}</strong>
      </span>
    </button>
  `).join("");
}

function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;

  grid.innerHTML = REVIEWS_DATA.map((rev) => `
    <article class="review-card reveal">
      <div class="review-stars" aria-label="${rev.rating} out of 5 stars">
        ${"★".repeat(rev.rating)}
      </div>
      <p class="review-text">“${rev.quote}”</p>
      <div class="review-author">
        <span class="author-name">${rev.name}</span>
        <span class="author-tag">${rev.tag}</span>
      </div>
    </article>
  `).join("");
}

/* --------------------------------------------------------------------------
   9. SHOPPING CART & DEMO CHECKOUT
   -------------------------------------------------------------------------- */
function addToCart(itemObj) {
  const existing = cart.find((entry) => entry.id === itemObj.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: itemObj.id,
      name: itemObj.name,
      price: itemObj.price,
      image: itemObj.image,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();

  const countBadge = document.getElementById("cartCount");
  if (countBadge) {
    countBadge.classList.remove("bump");
    void countBadge.offsetWidth;
    countBadge.classList.add("bump");
  }

  showToast(`Added ${itemObj.name} to your bag`);
}

function updateCartQty(id, delta) {
  const entry = cart.find((item) => item.id === id);
  if (!entry) return;

  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  const entry = cart.find((item) => item.id === id);
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
  if (entry) {
    showToast(`Removed ${entry.name}`);
  }
}

function getCartSummary() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { totalCount, subtotal };
}

function updateCartUI() {
  const { totalCount, subtotal } = getCartSummary();

  const countEl = document.getElementById("cartCount");
  const listEl = document.getElementById("cartList");
  const emptyEl = document.getElementById("cartEmpty");
  const footerEl = document.getElementById("drawerFooter");
  const subtotalEl = document.getElementById("cartSubtotal");
  const totalEl = document.getElementById("cartTotal");
  const checkoutCountEl = document.getElementById("checkoutItemCount");
  const checkoutTotalEl = document.getElementById("checkoutTotal");

  if (countEl) countEl.textContent = totalCount;
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(subtotal);
  if (checkoutCountEl) checkoutCountEl.textContent = totalCount;
  if (checkoutTotalEl) checkoutTotalEl.textContent = formatPrice(subtotal);

  if (!listEl || !emptyEl || !footerEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = "";
    emptyEl.hidden = false;
    footerEl.hidden = true;
    return;
  }

  emptyEl.hidden = true;
  // Only show footer when in cart items view
  const checkoutView = document.getElementById("checkoutView");
  const confirmationView = document.getElementById("orderConfirmationView");
  footerEl.hidden = Boolean(
    (checkoutView && !checkoutView.hidden) ||
    (confirmationView && !confirmationView.hidden)
  );

  listEl.innerHTML = cart.map((item) => `
    <li class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
      <div class="cart-item-info">
        <div class="cart-item-top">
          <span class="cart-item-title">${item.name}</span>
          <button type="button" class="cart-remove-btn" data-remove-id="${item.id}">Remove</button>
        </div>
        <div class="cart-item-bottom">
          <div class="qty-control" aria-label="Quantity for ${item.name}">
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
          <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
        </div>
      </div>
    </li>
  `).join("");
}

function showDrawerView(viewName) {
  const itemsView = document.getElementById("cartItemsView");
  const checkoutView = document.getElementById("checkoutView");
  const confirmView = document.getElementById("orderConfirmationView");
  const footerEl = document.getElementById("drawerFooter");

  if (!itemsView || !checkoutView || !confirmView || !footerEl) return;

  itemsView.hidden = viewName !== "items";
  checkoutView.hidden = viewName !== "checkout";
  confirmView.hidden = viewName !== "confirm";
  footerEl.hidden = viewName !== "items" || cart.length === 0;
}

function openCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  const toggle = document.getElementById("cartToggle");
  if (!drawer || !backdrop) return;

  showDrawerView("items");
  drawer.classList.add("open");
  backdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.setAttribute("aria-hidden", "false");
  if (toggle) toggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  const toggle = document.getElementById("cartToggle");
  if (!drawer || !backdrop) return;

  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.setAttribute("aria-hidden", "true");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

/* --------------------------------------------------------------------------
   10. VALIDATION HELPERS
   -------------------------------------------------------------------------- */
function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.toggle("invalid", Boolean(message));
  if (error) error.textContent = message;
  return !message;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

/* --------------------------------------------------------------------------
   11. LIGHTBOX
   -------------------------------------------------------------------------- */
function openLightbox(index) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  if (!lightbox || !img || !caption) return;

  activeLightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[activeLightboxIndex];
  img.src = item.src;
  img.alt = item.caption;
  caption.textContent = `${item.category} — ${item.caption}`;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  openLightbox(activeLightboxIndex + delta);
}

/* --------------------------------------------------------------------------
   12. NAVIGATION, SCROLL REVEAL & INTERACTIONS
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const backToTop = document.getElementById("backToTop");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const updateScrollUI = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("visible", y > 480);

    // Active nav highlight
    let current = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${current}`);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (mobileBtn && mobileNav) {
    const closeMobile = () => {
      mobileBtn.classList.remove("active");
      mobileNav.classList.remove("open");
      if (header) header.classList.remove("menu-open");
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileNav.setAttribute("aria-hidden", "true");
    };

    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileBtn.classList.toggle("active", isOpen);
      if (header) header.classList.toggle("menu-open", isOpen);
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobile);
    });
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function initScrollReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const dateInput = document.getElementById("resDate");
  const confirmation = document.getElementById("reservationConfirmation");
  const newResBtn = document.getElementById("newReservationBtn");

  if (!form || !dateInput) return;

  // Prevent selecting past dates
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const todayStr = `${yyyy}-${mm}-${dd}`;
  dateInput.setAttribute("min", todayStr);
  dateInput.value = todayStr;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resName").value.trim();
    const phone = document.getElementById("resPhone").value.trim();
    const email = document.getElementById("resEmail").value.trim();
    const date = dateInput.value;
    const time = document.getElementById("resTime").value;
    const guests = document.getElementById("resGuests").value;

    const okName = setFieldError("resName", "resNameError", name.length < 2 ? "Please enter your full name." : "");
    const okPhone = setFieldError("resPhone", "resPhoneError", !isValidPhone(phone) ? "Enter a valid phone number." : "");
    const okEmail = setFieldError("resEmail", "resEmailError", !isValidEmail(email) ? "Enter a valid email address." : "");
    const okDate = setFieldError("resDate", "resDateError", !date || date < todayStr ? "Please choose today or a future date." : "");
    const okTime = setFieldError("resTime", "resTimeError", !time ? "Select a preferred time." : "");
    const okGuests = setFieldError("resGuests", "resGuestsError", !guests ? "Select number of guests." : "");

    if (!(okName && okPhone && okEmail && okDate && okTime && okGuests)) return;

    const ref = generateRef("BB-RES");
    document.getElementById("resConfirmRef").textContent = ref;
    document.getElementById("resConfirmSummary").textContent =
      `Thank you, ${name}. Your demo request for ${guests} on ${date} at ${time} has been previewed locally.`;

    form.hidden = true;
    confirmation.hidden = false;
    showToast("Demo reservation request recorded locally");
  });

  if (newResBtn) {
    newResBtn.addEventListener("click", () => {
      form.reset();
      dateInput.value = todayStr;
      form.hidden = false;
      confirmation.hidden = true;
    });
  }
}

function initCheckoutForm() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("checkoutName").value.trim();
    const phone = document.getElementById("checkoutPhone").value.trim();
    const orderTypeEl = form.querySelector('input[name="orderType"]:checked');
    const orderType = orderTypeEl ? orderTypeEl.value : "Pickup";

    const okName = setFieldError("checkoutName", "checkoutNameError", name.length < 2 ? "Please enter your name." : "");
    const okPhone = setFieldError("checkoutPhone", "checkoutPhoneError", !isValidPhone(phone) ? "Enter a valid phone number." : "");

    if (!(okName && okPhone)) return;

    const { totalCount, subtotal } = getCartSummary();
    const ref = generateRef("BB");

    document.getElementById("demoOrderRef").textContent = ref;
    document.getElementById("demoOrderSummary").textContent =
      `${name}, your ${orderType} demo order of ${totalCount} item(s) totaling ${formatPrice(subtotal)} has been confirmed locally.`;

    // Clear cart after successful demo order
    cart = [];
    saveCart();
    updateCartUI();
    form.reset();
    showDrawerView("confirm");
    showToast(`Demo order ${ref} created`);
  });
}

function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const statusEl = document.getElementById("newsletterStatus");
  if (!form || !emailInput || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.classList.add("error");
      return;
    }

    statusEl.classList.remove("error");
    statusEl.textContent = "Demo confirmed — no email was saved or subscribed.";
    emailInput.value = "";
    showToast("Newsletter demo preview submitted");
  });
}

/* --------------------------------------------------------------------------
   13. EVENT DELEGATION & INIT
   -------------------------------------------------------------------------- */
function bindEvents() {
  // Menu category filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderMenu(activeCategory);
    });
  });

  // Footer category jump links
  document.querySelectorAll("[data-jump-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.getAttribute("data-jump-category");
      const targetBtn = document.querySelector(`.filter-btn[data-category="${cat}"]`);
      if (targetBtn) targetBtn.click();
    });
  });

  // Add to cart (Menu & Offers)
  document.body.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      const item = getMenuItemById(addBtn.getAttribute("data-add-id"));
      if (item) addToCart(item);
      return;
    }

    const offerBtn = e.target.closest("[data-add-offer-id]");
    if (offerBtn) {
      const offer = SPECIAL_OFFERS.find((o) => o.id === offerBtn.getAttribute("data-add-offer-id"));
      if (offer) {
        addToCart({
          id: offer.id,
          name: offer.title,
          price: offer.price,
          image: offer.image
        });
      }
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      const id = qtyBtn.getAttribute("data-qty-id");
      const delta = Number(qtyBtn.getAttribute("data-delta"));
      updateCartQty(id, delta);
      return;
    }

    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeFromCart(removeBtn.getAttribute("data-remove-id"));
      return;
    }

    const galleryBtn = e.target.closest("[data-gallery-index]");
    if (galleryBtn) {
      openLightbox(Number(galleryBtn.getAttribute("data-gallery-index")));
      return;
    }

    const socialBtn = e.target.closest("[data-demo-social]");
    if (socialBtn) {
      e.preventDefault();
      showToast(`${socialBtn.getAttribute("data-demo-social")} link placeholder — configure in index.html`);
    }
  });

  // Cart drawer controls
  const cartToggle = document.getElementById("cartToggle");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const browseMenuFromCart = document.getElementById("browseMenuFromCart");
  const proceedCheckoutBtn = document.getElementById("proceedCheckoutBtn");
  const backToBagBtn = document.getElementById("backToBagBtn");
  const doneOrderBtn = document.getElementById("doneOrderBtn");

  if (cartToggle) cartToggle.addEventListener("click", openCartDrawer);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);
  if (browseMenuFromCart) browseMenuFromCart.addEventListener("click", closeCartDrawer);
  if (proceedCheckoutBtn) proceedCheckoutBtn.addEventListener("click", () => showDrawerView("checkout"));
  if (backToBagBtn) backToBagBtn.addEventListener("click", () => showDrawerView("items"));
  if (doneOrderBtn) doneOrderBtn.addEventListener("click", closeCartDrawer);

  // Lightbox controls
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

  // Keyboard navigation for modals
  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightbox");
    const drawer = document.getElementById("cartDrawer");

    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }

    if (drawer && drawer.classList.contains("open") && e.key === "Escape") {
      closeCartDrawer();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateConfig();
  renderMenu(activeCategory);
  renderOffers();
  renderGallery();
  renderReviews();
  updateCartUI();
  bindEvents();
  initNavigation();
  initReservationForm();
  initCheckoutForm();
  initNewsletterForm();
  initScrollReveals();
});
