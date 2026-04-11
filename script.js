// Product data (matches your screenshot)
const products = [
  { id: 1, name: 'T-shirt', price: 500 },
  { id: 2, name: 'Shoes', price: 1200 }
];

// Cart state
let cart = JSON.parse(localStorage.getItem('ecommerceCart')) || [];

// DOM elements
const productListEl = document.getElementById('productList');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartSidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('overlay');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// Render products
function renderProducts() {
  productListEl.innerHTML = products.map(product => `
    <div class="product-card">
      <h3>${product.name}</h3>
      <div class="price">${product.price} BDT</div>
      <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
    </div>
  `).join('');

  // Add event listeners to Add to Cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    });
  });
}

// Add item to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Update cart UI and localStorage
function updateCart() {
  localStorage.setItem('ecommerceCart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
  updateCartTotal();
}

// Render cart items in sidebar
function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-price">${item.price} BDT</span>
      </div>
      <div class="cart-item-actions">
        <div class="quantity-control">
          <button class="quantity-btn decrease" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button class="quantity-btn increase" data-id="${item.id}">+</button>
        </div>
        <button class="remove-btn" data-id="${item.id}">🗑️</button>
      </div>
    </div>
  `).join('');

  // Attach event listeners for quantity and remove
  document.querySelectorAll('.decrease').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      decreaseQuantity(id);
    });
  });

  document.querySelectorAll('.increase').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      increaseQuantity(id);
    });
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      removeFromCart(id);
    });
  });
}

function decreaseQuantity(id) {
  const item = cart.find(item => item.id === id);
  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    cart = cart.filter(item => item.id !== id);
  }
  updateCart();
}

function increaseQuantity(id) {
  const item = cart.find(item => item.id === id);
  item.quantity += 1;
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = totalItems;
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotalEl.textContent = total;
}

function clearCart() {
  cart = [];
  updateCart();
}

// Sidebar toggle functions
function openCart() {
  cartSidebar.classList.add('open');
  overlay.classList.add('show');
}

function closeCartFunc() {
  cartSidebar.classList.remove('open');
  overlay.classList.remove('show');
}

// Checkout simulation
function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  alert(`Thank you for your order! Total: ${cartTotalEl.textContent} BDT`);
  clearCart();
  closeCartFunc();
}

// Event listeners
cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFunc);
overlay.addEventListener('click', closeCartFunc);
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);

// Initialize
renderProducts();
updateCartCount();
updateCartTotal();
renderCart(); // initial cart render based on localStorage
