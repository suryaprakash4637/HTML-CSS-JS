// Example product data
const products = [
  {id: 1, name: "iPhone 15", price: 999, img: "images/phone1.jpg"},
  {id: 2, name: "Samsung S23", price: 899, img: "images/phone2.jpg"},
  {id: 3, name: "OnePlus 11", price: 799, img: "images/phone3.jpg"}
];

let cart = [];

// Render products
function showProducts() {
  const list = document.getElementById("product-list");
  if (!list) return;
  list.innerHTML = products.map(p => `
    <div class="col-md-4">
      <div class="card shadow">
        <img src="${p.img}" class="card-img-top">
        <div class="card-body text-center">
          <h5>${p.name}</h5>
          <p>$${p.price}</p>
          <button class="btn btn-success" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({...product, qty: 1});
  }
  saveCart();
}

// Show cart
function showCart() {
  const cartTable = document.getElementById("cart-items");
  if (!cartTable) return;
  cartTable.innerHTML = cart.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>$${item.price}</td>
      <td>${item.qty}</td>
      <td>$${item.qty * item.price}</td>
      <td><button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">X</button></td>
    </tr>
  `).join("");
  document.getElementById("grand-total").innerText = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// Remove from cart
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

// Load cart on start
window.onload = () => {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  showProducts();
  showCart();
};
