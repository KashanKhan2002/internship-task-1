function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  if (!container || !totalElement) return;

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    const itemTotal = item.price * item.quantity;

    row.innerHTML = `
      <div>
        <strong>${item.name}</strong> <br>
        <small>Price: Rs. ${item.price.toLocaleString()}</small><br>
        <small>Quantity: ${item.quantity}</small>
      </div>
      <div>
        <strong>Rs. ${itemTotal.toLocaleString()}</strong><br>
        <button onclick="removeItem(${index})">Remove ❌</button>
      </div>
    `;

    total += itemTotal;
    container.appendChild(row);
  });

  totalElement.textContent = `Total: Rs. ${total.toLocaleString()}`;
  localStorage.setItem("checkoutTotal", total);
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// Call on page load
window.onload = function () {
  if (document.getElementById("cart-items")) {
    loadCart();
  }

  const totalBox = document.getElementById("checkout-total");
  if (totalBox) {
    const total = localStorage.getItem("checkoutTotal") || "0";
    totalBox.textContent = `Total: Rs. ${parseInt(total).toLocaleString()}`;
  }
};
