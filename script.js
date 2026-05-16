// =========================
// CART ELEMENTS
// =========================

const cartIcon = document.getElementById("cart-icon");

const cartSidebar = document.getElementById("cart-sidebar");

const closeCart = document.getElementById("close-cart");

const addToCartButtons = document.querySelectorAll(".add-to-cart");

const cartItemsContainer = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");

const cartTotal = document.getElementById("cart-total");

// =========================
// LOAD SAVED CART
// =========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =========================
// OPEN CART
// =========================

cartIcon.addEventListener("click", () => {

  cartSidebar.classList.add("active");

});

// =========================
// CLOSE CART
// =========================

closeCart.addEventListener("click", () => {

  cartSidebar.classList.remove("active");

});

// =========================
// ADD PRODUCTS
// =========================

addToCartButtons.forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.name;

    const price = parseFloat(button.dataset.price);

    const image = button.dataset.image;

    // CHECK IF PRODUCT EXISTS

    const existingProduct = cart.find(item => item.name === name);

    if(existingProduct){

      existingProduct.quantity += 1;

    } else {

      cart.push({
        name,
        price,
        image,
        quantity:1
      });

    }

    saveCart();

    updateCart();

    // AUTO OPEN CART

    cartSidebar.classList.add("active");

  });

});

// =========================
// UPDATE CART
// =========================

function updateCart(){

  cartItemsContainer.innerHTML = "";

  let total = 0;

  let totalItems = 0;

  // EMPTY CART MESSAGE

  if(cart.length === 0){

    cartItemsContainer.innerHTML = `

      <div class="empty-cart-message">

        <i class="fa-solid fa-bag-shopping"></i>

        <p>Your cart is empty</p>

      </div>

    `;

  }

  cart.forEach((item, index) => {

    total += item.price * item.quantity;

    totalItems += item.quantity;

    cartItemsContainer.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div class="cart-item-info">

          <h4>${item.name}</h4>

          <p>GHS ${item.price}</p>

          <div class="quantity-controls">

            <button onclick="decreaseQuantity(${index})">
              -
            </button>

            <span>${item.quantity}</span>

            <button onclick="increaseQuantity(${index})">
              +
            </button>

          </div>

        </div>

        <button class="remove-btn" onclick="removeItem(${index})">

          <i class="fa-solid fa-trash"></i>

        </button>

      </div>

    `;

  });

  cartCount.innerText = totalItems;

  cartTotal.innerText = total.toFixed(2);

}

// =========================
// SAVE CART
// =========================

function saveCart(){

  localStorage.setItem("cart", JSON.stringify(cart));

}

// =========================
// REMOVE ITEM
// =========================

function removeItem(index){

  cart.splice(index, 1);

  saveCart();

  updateCart();

}

// =========================
// INCREASE QUANTITY
// =========================

function increaseQuantity(index){

  cart[index].quantity++;

  saveCart();

  updateCart();

}

// =========================
// DECREASE QUANTITY
// =========================

function decreaseQuantity(index){

  if(cart[index].quantity > 1){

    cart[index].quantity--;

  } else {

    cart.splice(index, 1);

  }

  saveCart();

  updateCart();

}

// =========================
// INITIAL LOAD
// =========================

updateCart();

// =========================
// PRODUCT SEARCH
// =========================

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

const productCards = document.querySelectorAll(".product-card");

function searchProducts(){

  const searchValue = searchInput.value.toLowerCase();

  productCards.forEach(card => {

    const productName = card
      .querySelector("h3")
      .innerText
      .toLowerCase();

    if(productName.includes(searchValue)){

      card.style.display = "block";

    } else {

      card.style.display = "none";

    }

  });

}

// =========================
// SEARCH BUTTON
// =========================

searchBtn.addEventListener("click", searchProducts);

// =========================
// SEARCH WHILE TYPING
// =========================

searchInput.addEventListener("keyup", searchProducts);