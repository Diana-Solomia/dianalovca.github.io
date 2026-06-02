let cart = [];

// ===== КНИГИ =====
const books = [
  { id: 1, name: "1984", price: 320, isbn: "9780451524935" },
  { id: 2, name: "Animal Farm", price: 280, isbn: "9780451526342" },
  { id: 3, name: "Sapiens", price: 450, isbn: "9780062316097" },
  { id: 4, name: "Atomic Habits", price: 399, isbn: "9781847941831" },
  { id: 5, name: "Deep Work", price: 370, isbn: "9781455586691" },
  { id: 6, name: "The Hobbit", price: 420, isbn: "9780261103344" },
  { id: 7, name: "Harry Potter 1", price: 490, isbn: "9780747532699" },
  { id: 8, name: "Harry Potter 2", price: 510, isbn: "9780747538493" },
  { id: 9, name: "Harry Potter 3", price: 520, isbn: "9780747542155" },
  { id: 10, name: "The Lord of the Rings", price: 690, isbn: "9780261102385" },
  { id: 11, name: "The Little Prince", price: 250, isbn: "9780156012195" },
  { id: 12, name: "Brave New World", price: 340, isbn: "9780060850524" },
  { id: 13, name: "Fahrenheit 451", price: 330, isbn: "9781451673319" },
  { id: 14, name: "The Alchemist", price: 310, isbn: "9780061122415" },
  { id: 15, name: "Dracula", price: 310, isbn: "9780486411095" },
  { id: 16, name: "Frankenstein", price: 300, isbn: "9780486282114" },
  { id: 17, name: "Gone Girl", price: 410, isbn: "9780307588371" },
  { id: 18, name: "The Da Vinci Code", price: 420, isbn: "9780307474278" },
  { id: 19, name: "The Shining", price: 470, isbn: "9780307743657" },
  { id: 20, name: "IT", price: 620, isbn: "9781501142970" }
];

// ===== КОШИК =====
function loadCart() {
  try {
    const saved = localStorage.getItem("cart");
    cart = saved ? JSON.parse(saved) : [];
  } catch (error) {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===== ОБКЛАДИНКИ =====
function getImg(isbn) {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

// ===== ВІДОБРАЖЕННЯ КНИГ =====
function renderBooks(list = books) {
  const container = document.getElementById("booksContainer");

  if (!container) {
    console.error("Не знайдено #booksContainer");
    return;
  }

  container.innerHTML = "";

  list.forEach(book => {
    container.innerHTML += `
      <div class="card">
        <img
          src="${getImg(book.isbn)}"
          alt="${book.name}"
          onerror="this.src='https://via.placeholder.com/300x450?text=No+Cover'"
        >

        <h3>${book.name}</h3>

        <p>${book.price} грн</p>

        <button onclick="addToCart(${book.id})">
          Додати в кошик
        </button>
      </div>
    `;
  });
}

// ===== ПОШУК =====
function searchBooks() {
  const input = document.getElementById("searchInput");

  if (!input) return;

  const value = input.value.toLowerCase().trim();

  const filtered = books.filter(book =>
    book.name.toLowerCase().includes(value)
  );

  renderBooks(filtered);
}

// ===== ДОДАТИ В КОШИК =====
function addToCart(id) {
  const book = books.find(b => b.id === id);

  if (!book) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      ...book,
      qty: 1
    });
  }

  saveCart();
  updateCart();
}

// ===== ВИДАЛИТИ =====
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveCart();
  updateCart();
}

// ===== КІЛЬКІСТЬ =====
function changeQty(id, action) {
  const item = cart.find(i => i.id === id);

  if (!item) return;

  if (action === "plus") {
    item.qty++;
  }

  if (action === "minus") {
    item.qty--;
  }

  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  updateCart();
}

// ===== ОНОВЛЕННЯ КОШИКА =====
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");
  const cartCount = document.getElementById("cartCount");

  if (!cartItems) return;

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">

        <img
          src="${getImg(item.isbn)}"
          width="60"
          onerror="this.src='https://via.placeholder.com/60x90'"
        >

        <div>
          <h4>${item.name}</h4>

          <p>${item.price} грн × ${item.qty}</p>

          <button onclick="changeQty(${item.id}, 'minus')">−</button>

          <button onclick="changeQty(${item.id}, 'plus')">+</button>

          <button onclick="removeFromCart(${item.id})">
            Видалити
          </button>
        </div>

      </div>
    `;
  });

  if (totalPrice) {
    totalPrice.textContent = `${total} грн`;
  }

  if (cartCount) {
    cartCount.textContent = count;
  }
}

// ===== ВІДКРИТИ КОШИК =====
function toggleCart() {
  const cartBox = document.getElementById("cart");

  if (!cartBox) return;

  cartBox.classList.toggle("active");
}

// ===== ОФОРМЛЕННЯ =====
function checkout() {
  if (cart.length === 0) {
    alert("Кошик порожній!");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const payment = prompt(
    "Спосіб оплати:\n1 - Карта\n2 - Готівка\n3 - Apple Pay\n4 - Google Pay"
  );

  if (payment === null) return;

  alert(`Замовлення оформлено!\nДо сплати: ${total} грн`);

  cart = [];

  saveCart();
  updateCart();
}

// ===== ЗАПУСК =====
document.addEventListener("DOMContentLoaded", () => {
  loadCart();

  renderBooks();

  updateCart();

  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.addEventListener("input", searchBooks);
  }
});document.addEventListener("DOMContentLoaded", () => {
    console.log("JS працює");
    renderBooks();
});