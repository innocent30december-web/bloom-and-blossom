
export const product = [
    {
        id: 1,
        name: "Red Rose Bouquet",
        price: 45000,
        category: "Rose",
        stock: 10,
        image: "../IMAGES/FLOWERS/red-rose.jpg"
    },
    {
        id: 2,
        name: "White Lily Bouquet",
        price: 55000,
        category: "Lilies",
        stock: 7,
        image: "../IMAGES/FLOWERS/white-lilies.jpg"
    },
    {
        id: 3,
        name: "Wedding flower",
        price: 120000,
        category: "Wedding Flowers",
        stock: 7,
        image: "../IMAGES/FLOWERS/wedding-flowers.jpg"
    },
    {
        id: 4,
        name: "birthday flower",
        price: 65000,
        category: "Birthday Flowers",
        stock: 7,
        image: "../IMAGES/FLOWERS/wedding-flowers.jpg"
    },
    {
        id: 5,
        name: "gift arrangement",
        price: 85000,
        category: "Gift Arrangements",
        stock: 7,
        image: "../IMAGES/FLOWERS/gift-arrangement.jpg"
    },
];


// Display all products
export const displayProduct = (searchText = "") => {

    const display = document.querySelector(".product-sections");

    if (!display) return;

    const categories = [
        "Rose",
        "Lilies",
        "Wedding Flowers",
        "Birthday Flowers",
        "Gift Arrangements"
    ];
    categories.forEach((category) => {

        const section = document.createElement("section");
        section.className = category.toLowerCase().replaceAll(" ", "-");

        const heading = document.createElement("h2");

        heading.textContent = category;
        section.appendChild(heading);
        display.appendChild(section);

    });

    const filteredProducts = product.filter((flower) => {
        return flower.name.toLowerCase().includes(searchText.toLowerCase());
    });

    display.innerHTML = filteredProducts.map((flower) => {

        return `
            <div class="imagediv">

                <img src="${flower.image}" alt="${flower.name}">

                <h3>${flower.name}</h3>

                <span>UGX ${flower.price.toLocaleString()}</span>

                <div class="product-rating">

                    <p>Rate this flower:</p>

                    <div class="stars">

                        ${[1, 2, 3, 4, 5].map((rating) => `
                            <button
                                type="button"
                                data-rating="${rating}"
                                data-id="${flower.id}"
                            >★</button>
                        `).join("")}

                        <span class="rating-value">0.0</span>

                    </div>

                    <p class="rating-message"></p>

                </div>

                <button
                    class="add-to-cart"
                    data-id="${flower.id}"
                >
                    Add to Cart
                </button>

            </div>
        `;

    }).join("");

};
