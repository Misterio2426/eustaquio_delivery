const products = [
  {
    id: 1,
    name: "Combo Express Eustaquio",
    description: "Hamburguesa artesanal, papas crocantes y bebida fría.",
    price: 18.5
  },
  {
    id: 2,
    name: "Alitas BBQ x6",
    description: "Seis alitas bañadas en salsa BBQ con dip de la casa.",
    price: 21.0
  },
  {
    id: 3,
    name: "Pack Familiar",
    description: "Dos combos completos más porción extra de papas y salsas.",
    price: 39.0
  },
  {
    id: 4,
    name: "Bebida Refrescante",
    description: "Gaseosa o chicha helada de 500 ml para acompañar tu pedido.",
    price: 5.5
  }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const statusMsg = document.getElementById("statusMsg");

function formatPrice(amount) {
  return `S/ ${amount.toFixed(2)}`;
}

function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>${formatPrice(product.price)}</strong></p>
      <button type="button" data-id="${product.id}">Agregar</button>
    `;
    productGrid.appendChild(card);
  });
}

function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;

  const totalQuantity = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cart.reduce((acc, item) => acc + item.qty * item.price, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(totalAmount);

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="empty">Tu carrito está vacío. Agrega un producto.</li>';
    return;
  }

  cartItems.innerHTML = "";
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.qty} — ${formatPrice(item.qty * item.price)}`;
    cartItems.appendChild(li);
  });
}

if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;

    const id = Number(button.dataset.id);
    const selected = products.find((item) => item.id === id);
    if (!selected) return;

    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...selected, qty: 1 });
    }

    if (statusMsg) statusMsg.textContent = "";
    renderCart();
  });
}

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (!statusMsg) return;
    if (cart.length === 0) {
      statusMsg.textContent = "Agrega al menos un producto antes de confirmar.";
      return;
    }
    statusMsg.textContent = "Pedido listo para coordinar entrega.";
  });
}

renderProducts();
renderCart();
console.log('Total de pedidos activos:', pedidos.length);
console.log('Total de entregas completadas:', entregas.length);
