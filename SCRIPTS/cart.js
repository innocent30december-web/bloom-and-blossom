
export const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart quantity in navigation

export const updateCartCount = () => {
    const cartCount = document.querySelector(".cart-count");

    if (!cartCount) return;

    const totalQuantity = cart.reduce(
        (total, flower) => total + (flower.quantity || 1),
        0
    );

    cartCount.textContent = totalQuantity;

    cartCount.style.display = totalQuantity > 0 ? "inline-flex" : "none";
};

// Add a flower to the cart

export const addToCart = (flower) => {
    const existingFlower = cart.find(
        (item) => item.id === flower.id
    );

    if (existingFlower) {
        existingFlower.quantity += 1;
    } else {
        cart.push({
            ...flower,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
};


// Display cart items on the page



export const displayCart = () => {
    const cartItems = document.querySelector(".cart-items");
    const cartTotal = document.querySelector(".cart-total");
    const checkoutBtn = document.querySelector(".checkout-btn");
    const continueShoppingBtn = document.querySelector(".continue-shopping-btn");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((flower) => {
        const quantity = flower.quantity || 1;
        const subtotal = flower.price * quantity;

        total += subtotal;

        cartItems.innerHTML += `
        <div class="cart-item">

            <img src="${flower.image}" alt="${flower.name}">
            <h3>${flower.name}</h3>

            <p>Price per bouquet: UGX ${flower.price.toLocaleString()}</p>

            <div class="quantity-controls">
                <button class="decrease-quantity" data-id="${flower.id}">−</button>

                <span>${quantity}</span>

                <button class="increase-quantity" data-id="${flower.id}">+</button>
            </div>

            <p>Subtotal: UGX ${subtotal.toLocaleString()}</p>

            <button class="remove-from-cart" data-id="${flower.id}">
                Remove
            </button>
        </div>
        `;
    });

    // EMPTY CART
    if (cart.length === 0) {

        cartItems.innerHTML = `
        <div class="empty-cart">
            <h3>Your cart is empty 🌸</h3>
            <p>You haven't added any flowers yet.</p>
            <p>Explore our beautiful collection and find something special!</p>

            <a href="index.html#flowers" class="shop-now-btn">
                Shop Now
            </a>
        </div>
        `;

        if (cartTotal) cartTotal.style.display = "none";
        if (checkoutBtn) checkoutBtn.style.display = "none";
        if (continueShoppingBtn) continueShoppingBtn.style.display = "none";

        return;
    }

    // CART CONTAINS FLOWERS
    if (cartTotal) {
        cartTotal.style.display = "block";
        cartTotal.textContent = `Total: UGX ${total.toLocaleString()}`;
    }

    if (checkoutBtn) checkoutBtn.style.display = "inline-block";
    if (continueShoppingBtn) continueShoppingBtn.style.display = "inline-block";
};



updateCartCount();

displayCart();


document.addEventListener("click", (event) => {
    if (event.target.classList.contains("remove-from-cart")) {
        const id = Number(event.target.dataset.id);

        const updatedCart = cart.filter((flower) => flower.id !== id);

        cart.splice(0, cart.length, ...updatedCart);

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        displayCart();
    }
});


document.addEventListener("click", (event) => {
    const button = event.target;

    if (
        button.classList.contains("increase-quantity") ||
        button.classList.contains("decrease-quantity")
    ) {
        const id = Number(button.dataset.id);

        const flower = cart.find((item) => item.id === id);

        if (!flower) return;

        flower.quantity = flower.quantity || 1;

        if (button.classList.contains("increase-quantity")) {
            if (flower.quantity < flower.stock) {
                flower.quantity++;
            }
        }

        if (button.classList.contains("decrease-quantity")) {
            if (flower.quantity > 1) {
                flower.quantity--;
            }
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        displayCart();
    }
});

console.log(cart)