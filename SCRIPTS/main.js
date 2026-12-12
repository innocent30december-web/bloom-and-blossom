
import { product, displayProduct } from "./product.js";

import {
    cart,
    addToCart,
    displayCart,
    updateCartCount
} from "./cart.js";


// =====================================
// 1. INITIALISE THE APPLICATION
// =====================================

document.title = "Bloom&Blossom | Flower Shop";

displayProduct();
displayCart();
updateCartCount();


// =====================================
// 2. RETRIEVE SAVED PRODUCT RATINGS
// =====================================

const ratings = JSON.parse(
    localStorage.getItem("productRatings")
) || {};


// =====================================
// 3. RESTORE PRODUCT RATINGS
// =====================================

const restoreRatings = () => {

    document.querySelectorAll(".stars").forEach((starGroup) => {

        const firstStar = starGroup.querySelector("button");

        if (!firstStar) return;

        const flowerId = Number(firstStar.dataset.id);

        const savedRating = Number(ratings[flowerId]) || 0;

        const ratingValue =
            starGroup.querySelector(".rating-value");

        if (ratingValue) {
            ratingValue.textContent = savedRating.toFixed(1);
        }

        starGroup.querySelectorAll("button").forEach((star) => {

            const starRating = Number(star.dataset.rating);

            star.style.color =
                starRating <= savedRating ? "gold" : "lightgray";

        });

    });

};

restoreRatings();


// =====================================
// 4. CALCULATE AVERAGE RATING
// =====================================

const calculateAverage = (ratingList) => {

    if (!ratingList.length) return 0;

    const total = ratingList.reduce(
        (sum, rating) => sum + rating,
        0
    );

    return total / ratingList.length;

};


// =====================================
// 5. SEARCH FLOWERS
// =====================================

const searchBar = document.querySelector(".search-bar");

if (searchBar) {

    searchBar.addEventListener("input", () => {

        const searchText = searchBar.value.trim();

        displayProduct(searchText);

        // Restore ratings after products are rendered
        restoreRatings();

    });

}

// =====================================
// 6. FILTER FLOWERS BY CATEGORY
// =====================================

const categoryButtons = document.querySelectorAll(
    ".category-filters button"
);

let selectedCategory = "all";

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        const searchText = searchBar ? searchBar.value.trim() : "";

        displayProduct(searchText, selectedCategory);

        restoreRatings();

    });

});

// =====================================
// 6. CART POPUP FUNCTIONS
// =====================================

const cartPopup = document.querySelector(".cart-popup");

let previousFocus = null;


// OPEN POPUP

const openCartPopup = (button) => {

    if (!cartPopup) return;

    previousFocus = button;

    cartPopup.classList.add("active");

    cartPopup.setAttribute("aria-hidden", "false");

    const continueButton =
        cartPopup.querySelector(".continue-shopping");

    if (continueButton) {
        continueButton.focus();
    }

};


// CLOSE POPUP

const closeCartPopup = () => {

    if (!cartPopup) return;

    // Release focus from the popup before hiding it
    if (cartPopup.contains(document.activeElement)) {
        document.activeElement.blur();
    }

    cartPopup.classList.remove("active");

    cartPopup.setAttribute("aria-hidden", "true");

    // Return focus to the original Add to Cart button
    if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
    }

    previousFocus = null;

};


// =====================================
// 7. HANDLE ALL CLICK EVENTS
// =====================================

document.addEventListener("click", (event) => {

    const target = event.target;

    // ---------------------------------
    // ADD TO CART
    // ---------------------------------

    const addButton = target.closest(".add-to-cart");

    if (addButton) {

        const flowerId = Number(addButton.dataset.id);

        const selectedFlower = product.find(
            (flower) => flower.id === flowerId
        );

        if (!selectedFlower) return;

        addToCart(selectedFlower);

        console.log(
            "Added to cart:",
            selectedFlower.name
        );

        openCartPopup(addButton);

        return;

    }


    // ---------------------------------
    // CONTINUE SHOPPING
    // ---------------------------------

    if (target.closest(".continue-shopping")) {

        closeCartPopup();

        return;

    }


    // ---------------------------------
    // VIEW CART
    // ---------------------------------

    if (target.closest(".view-cart")) {

        window.location.href = "cart.html";

        return;

    }


    // ---------------------------------
    // CLOSE POPUP BY CLICKING OVERLAY
    // ---------------------------------

    if (cartPopup && target === cartPopup) {

        closeCartPopup();

        return;

    }


    // ---------------------------------
    // PRODUCT STAR RATINGS
    // ---------------------------------

    const ratingButton = target.closest(".stars button");

    if (ratingButton) {

        const rating = Number(ratingButton.dataset.rating);

        const flowerId = Number(ratingButton.dataset.id);

        if (
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5 ||
            !flowerId
        ) {
            return;
        }

        const starGroup = ratingButton.closest(".stars");

        if (!starGroup) return;

        // Update star colours
        starGroup.querySelectorAll("button").forEach((star) => {

            const starRating = Number(star.dataset.rating);

            star.style.color =
                starRating <= rating ? "gold" : "lightgray";

        });

        // Update displayed rating
        const ratingValue =
            starGroup.querySelector(".rating-value");

        if (ratingValue) {
            ratingValue.textContent = rating.toFixed(1);
        }

        // Save rating
        ratings[flowerId] = rating;

        localStorage.setItem(
            "productRatings",
            JSON.stringify(ratings)
        );

        console.log("Updated ratings:", ratings);

    }

});


// =====================================
// 8. CLOSE POPUP USING ESCAPE
// =====================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && cartPopup?.classList.contains("active")) {

        closeCartPopup();

    }

});


// =====================================
// 9. STICKY HEADER SCROLL EFFECT
// =====================================

const header = document.querySelector(".header");

if (header) {

    const handleScroll = () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    };

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    // Apply correct state on page load
    handleScroll();

}