// Product data with high-quality demo images
const products = [
  // Electronics
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 1999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 2,
    name: "Smartphone 128GB",
    category: "Electronics",
    price: 15999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 3,
    name: "Wireless Charging Pad",
    category: "Electronics",
    price: 1299,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 2499,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop&crop=center"
  },

  // Clothing
  {
    id: 5,
    name: "Cotton T-Shirt",
    category: "Clothing",
    price: 599,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 6,
    name: "Denim Jeans",
    category: "Clothing",
    price: 1999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 7,
    name: "Hooded Sweatshirt",
    category: "Clothing",
    price: 1499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 8,
    name: "Running Shoes",
    category: "Clothing",
    price: 3499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop&crop=center"
  },

  // Home
  {
    id: 9,
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 10,
    name: "Throw Pillow Set",
    category: "Home",
    price: 899,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 11,
    name: "Wall Clock",
    category: "Home",
    price: 799,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 12,
    name: "Plant Pot Set",
    category: "Home",
    price: 649,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&crop=center"
  },

  // Accessories
  {
    id: 13,
    name: "Leather Wallet",
    category: "Accessories",
    price: 899,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 14,
    name: "Sunglasses",
    category: "Accessories",
    price: 1299,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 15,
    name: "Backpack",
    category: "Accessories",
    price: 1899,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 16,
    name: "Luxury Watch",
    category: "Accessories",
    price: 2999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&crop=center"
  }
];

// DOM elements
const productGrid = document.getElementById("product-grid");
const catButtons = document.querySelectorAll(".cat-btn");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const cartCount = document.getElementById("cart-count");

// State
let filteredProducts = [...products];
let activeCategory = "All";
let cartItems = 0;

// Utility functions
function formatRating(rating) {
  return "⭐".repeat(Math.floor(rating)) + (rating % 1 !== 0 ? "⭐" : "");
}

function updateCartCount() {
  cartCount.textContent = cartItems;
  // Add animation
  cartCount.style.transform = "scale(1.2)";
  setTimeout(() => {
    cartCount.style.transform = "scale(1)";
  }, 200);
}

// Render products
function renderProducts(productsList) {
  productGrid.innerHTML = "";

  if (productsList.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
        <h3 style="color: #6b7280; margin-bottom: 1rem;">No products found</h3>
        <p style="color: #9ca3af;">Try adjusting your search or filter criteria</p>
      </div>
    `;
    return;
  }

  productsList.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-title">${product.name}</div>
      <div class="product-category">${product.category}</div>
      <div class="product-price">₹${product.price.toLocaleString()}</div>
      <div class="product-rating">${formatRating(product.rating)} (${product.rating})</div>
      <div class="product-actions">
        <button class="btn secondary btn-add-cart" data-id="${product.id}">
          🛒 Add to Cart
        </button>
        <button class="btn primary">
          Buy Now
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });

  // Add event listeners for cart buttons
  document.querySelectorAll(".btn-add-cart").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      cartItems++;
      updateCartCount();

      // Add visual feedback
      btn.textContent = "✓ Added!";
      btn.style.background = "#10b981";
      setTimeout(() => {
        btn.innerHTML = '🛒 Add to Cart';
        btn.style.background = "";
      }, 1000);
    });
  });
}

// Filter and sort products
function applyFilters() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  let filtered = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = !searchTerm ||
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  // Apply sorting
  const sortValue = sortSelect.value;
  switch (sortValue) {
    case "low-high":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "high-low":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // Keep original order for "featured"
      break;
  }

  filteredProducts = filtered;
  renderProducts(filteredProducts);
}

// Category button event listeners
catButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Update active state
    catButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    activeCategory = btn.dataset.category;
    applyFilters();
  });
});

// Search input event listener
searchInput.addEventListener("input", applyFilters);

// Sort select event listener
sortSelect.addEventListener("change", applyFilters);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize the app
function init() {
  renderProducts(products);

  // Add loading animation
  productGrid.style.opacity = "0";
  setTimeout(() => {
    productGrid.style.transition = "opacity 0.5s ease";
    productGrid.style.opacity = "1";
  }, 100);
}

// Start the application
document.addEventListener("DOMContentLoaded", init);

// Add some interactive features
document.addEventListener("DOMContentLoaded", () => {
  // Add scroll effect to navbar
  let lastScrollTop = 0;
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      navbar.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      navbar.style.transform = 'translateY(0)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });

  // Add hover effects for deal cards
  document.querySelectorAll('.deal-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
});
