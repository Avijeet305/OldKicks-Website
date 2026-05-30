// Cart state management
const CART_STORAGE_KEY = "oldKickCart";

// Cart state
let cart = {
  items: [],
  total: 0,
};

// Initialize cart from localStorage
function initCart() {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartUI();
  }
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartUI();
}

// Add item to cart
function addToCart(product) {
  const existingItem = cart.items.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  updateCartTotal();
  saveCart();
  showNotification("Product added to cart");
}

// Remove item from cart
function removeFromCart(productId) {
  cart.items = cart.items.filter((item) => item.id !== productId);
  updateCartTotal();
  saveCart();
}

// Update item quantity
function updateQuantity(productId, change) {
  const item = cart.items.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartTotal();
      saveCart();
    }
  }
}

// Update cart total
function updateCartTotal() {
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}

// Show notification
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.textContent = message;
  document.body.appendChild(notification);

  // Trigger animation
  setTimeout(() => notification.classList.add("show"), 100);

  // Remove notification after 2.5 seconds
  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => notification.remove(), 300);
  }, 2500);
}

// Update cart UI
function updateCartUI() {
  // Update cart count
  const cartCount = document.querySelector(".cart-count");
  if (cartCount) {
    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }

  // Update cart drawer if it exists
  const cartDrawer = document.querySelector(".cart-drawer");
  if (cartDrawer) {
    const cartItems = cartDrawer.querySelector(".cart-items");
    const cartTotal = cartDrawer.querySelector(".cart-total");

    if (cartItems) {
      cartItems.innerHTML = cart.items
        .map(
          (item) => `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>$${item.price}</p>
            <div class="quantity-controls">
              <button onclick="updateQuantity('${item.id}', -1)">-</button>
              <span>${item.quantity}</span>
              <button onclick="updateQuantity('${item.id}', 1)">+</button>
            </div>
          </div>
          <button class="remove-item" onclick="removeFromCart('${item.id}')">×</button>
        </div>
      `
        )
        .join("");
    }

    if (cartTotal) {
      cartTotal.textContent = `$${cart.total.toFixed(2)}`;
    }
  }
}

// Toggle cart drawer
function toggleCart() {
  const drawer = document.querySelector(".cart-drawer");
  if (drawer) {
    drawer.classList.toggle("open");
  }
}

// Initialize cart when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initCart();

  // Add cart drawer to body if it doesn't exist
  if (!document.querySelector(".cart-drawer")) {
    const cartDrawer = document.createElement("div");
    cartDrawer.className = "cart-drawer";
    cartDrawer.innerHTML = `
      <div class="cart-header">
        <h3>Your Cart</h3>
        <button class="close-cart" onclick="toggleCart()">×</button>
      </div>
      <div class="cart-items"></div>
      <div class="cart-footer">
        <div class="cart-total">Total: $0.00</div>
        <button class="checkout-btn">Checkout</button>
      </div>
    `;
    document.body.appendChild(cartDrawer);
  }

  // Add cart notification styles if they don't exist
  if (!document.querySelector("#cart-styles")) {
    const style = document.createElement("style");
    style.id = "cart-styles";
    style.textContent = `
      .cart-drawer {
        position: fixed;
        top: 0;
        right: -400px;
        width: 400px;
        height: 100vh;
        background: white;
        box-shadow: -2px 0 10px rgba(0,0,0,0.1);
        z-index: 1000;
        transition: right 0.3s ease;
        display: flex;
        flex-direction: column;
      }
      
      .cart-drawer.open {
        right: 0;
      }
      
      .cart-header {
        padding: 20px;
        border-bottom: 1px solid #eee;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      
      .cart-header h3 {
        margin: 0;
        font-size: 1.5rem;
      }
      
      .close-cart {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        color: #666;
      }
      
      .cart-items {
        flex: 1;
        overflow-y: auto;
        padding: 20px;
      }
      
      .cart-item {
        display: flex;
        gap: 15px;
        padding: 15px 0;
        border-bottom: 1px solid #eee;
        position: relative;
      }
      
      .cart-item img {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 4px;
      }
      
      .cart-item-details {
        flex: 1;
      }
      
      .cart-item-details h4 {
        margin: 0 0 5px;
        font-size: 1rem;
      }
      
      .quantity-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 10px;
      }
      
      .quantity-controls button {
        width: 25px;
        height: 25px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
      }
      
      .remove-item {
        position: absolute;
        top: 15px;
        right: 0;
        background: none;
        border: none;
        font-size: 20px;
        color: #666;
        cursor: pointer;
        padding: 0;
      }
      
      .cart-footer {
        padding: 20px;
        border-top: 1px solid #eee;
        background: white;
      }
      
      .cart-total {
        font-size: 1.2rem;
        font-weight: bold;
        margin-bottom: 15px;
      }
      
      .checkout-btn {
        width: 100%;
        padding: 12px;
        background: #000;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      
      .cart-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: #000;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        z-index: 1001;
        transform: translateX(120%);
        transition: transform 0.3s ease;
      }
      
      .cart-notification.show {
        transform: translateX(0);
      }
    `;
    document.head.appendChild(style);
  }
});

// Make functions available globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleCart = toggleCart;
