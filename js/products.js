const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 8000,
    image: "images/download.jpeg"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 7000,
    image: "images/download (1).jpeg"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 10000,
    image: "images/download (2).jpeg"
  }
];

const productList = document.getElementById("product-list");

if (productList) {
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Rs. ${product.price.toLocaleString()}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productList.appendChild(card);
  });
}

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === productId);

  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}