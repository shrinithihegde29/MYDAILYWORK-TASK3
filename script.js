const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (document.getElementById("products")) {
  const productDiv = document.getElementById("products");
  products.forEach(p => {
    productDiv.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

if (document.getElementById("cart-items")) {
  const list = document.getElementById("cart-items");
  let total = 0;
  cart.forEach(item => {
    list.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    total += item.price;
  });
  document.getElementById("total").innerText = "Total: ₹" + total;
}

function checkout() {
  alert("Order placed successfully!");
  localStorage.clear();
}