/* =========================
   ÜRÜNLER
========================= */

const products = [

    {
        id: 1,
        brand: "Neways",
        name: "6619-Tensel Firfirli Ferace Gri",
        price: 3099.99,
        oldPrice: 3649.99,
        category: "Giyim",
        sizes: ["S", "M", "L", "XL"],
        color: "Gri",
        fabric: "Viskon",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 2,
        brand: "Benin",
        name: "Kapüşon Detaylı Fermuarlı Spor Kap",
        price: 1299.99,
        oldPrice: 1899.99,
        category: "Giyim",
        sizes: ["S", "M", "L"],
        color: "Gri",
        fabric: "Pamuk",
        feature: "Yeni",
        image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 3,
        brand: "Kadeem Giyim",
        name: "Ravza Dubai İpeği Abaya",
        price: 1999.99,
        oldPrice: 2499.99,
        category: "Elbise",
        sizes: ["M", "L", "XL"],
        color: "Siyah",
        fabric: "Polyester",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        brand: "Kadeem Giyim",
        name: "Sahra Cupra Kemer Detaylı Ferace",
        price: 2999.99,
        oldPrice: 3249.99,
        category: "Giyim",
        sizes: ["S", "M", "L", "XL"],
        color: "Yeşil",
        fabric: "Viskon",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        brand: "Laliva",
        name: "Kemerli Modern Trençkot",
        price: 1899.99,
        oldPrice: 2199.99,
        category: "Giyim",
        sizes: ["S", "M", "L"],
        color: "Bej",
        fabric: "Polyester",
        feature: "Yeni",
        image:
        "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 6,
        brand: "Neways",
        name: "Düğme Detaylı Uzun Kap",
        price: 1599.99,
        oldPrice: 1799.99,
        category: "Giyim",
        sizes: ["M", "L", "XL"],
        color: "Bej",
        fabric: "Pamuk",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 7,
        brand: "Benin",
        name: "Fermuarlı Oversize Sweat",
        price: 899.99,
        oldPrice: 999.99,
        category: "Giyim",
        sizes: ["S", "M", "L", "XL"],
        color: "Gri",
        fabric: "Pamuk",
        feature: "Yeni",
        image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 8,
        brand: "Kadeem Giyim",
        name: "Klasik Siyah Ferace",
        price: 2199.99,
        oldPrice: 2499.99,
        category: "Elbise",
        sizes: ["S", "M", "L"],
        color: "Siyah",
        fabric: "Viskon",
        feature: "Yeni",
        image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 9,
        brand: "Laliva",
        name: "Kuşaklı Günlük Pardösü",
        price: 1699.99,
        oldPrice: 1999.99,
        category: "Giyim",
        sizes: ["S", "M", "L", "XL"],
        color: "Yeşil",
        fabric: "Polyester",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 10,
        brand: "Neways",
        name: "Premium Tensel Ferace",
        price: 2799.99,
        oldPrice: 3299.99,
        category: "Büyük Beden",
        sizes: ["L", "XL"],
        color: "Gri",
        fabric: "Viskon",
        feature: "Yeni",
        image:
        "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 11,
        brand: "Benin",
        name: "Kapüşonlu Spor Tunik",
        price: 999.99,
        oldPrice: 1199.99,
        category: "Giyim",
        sizes: ["S", "M", "L"],
        color: "Siyah",
        fabric: "Pamuk",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 12,
        brand: "Kadeem Giyim",
        name: "Kemerli Cupra Ferace",
        price: 2499.99,
        oldPrice: 2899.99,
        category: "Büyük Beden",
        sizes: ["L", "XL"],
        color: "Yeşil",
        fabric: "Viskon",
        feature: "İndirimli",
        image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80"
    }

];


/* =========================
   DEĞİŞKENLER
========================= */

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

let selectedProduct = null;


/* =========================
   PARA FORMATLAMA
========================= */

function money(price) {

    return price.toLocaleString("tr-TR", {
        style: "currency",
        currency: "TRY"
    });

}


/* =========================
   ÜRÜNLERİ GÖSTER
========================= */

function displayProducts() {

    const list =
        document.getElementById("productList");

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();


    const category =
        document.getElementById("categorySelect").value;

    const size =
        document.getElementById("sizeSelect").value;

    const color =
        document.getElementById("colorSelect").value;

    const brand =
        document.getElementById("brandSelect").value;

    const fabric =
        document.getElementById("fabricSelect").value;

    const feature =
        document.getElementById("featureSelect").value;


    let filtered = products.filter(product => {

        const text =
            `${product.brand} ${product.name}`
            .toLowerCase();


        return (

            (!search || text.includes(search))

            &&

            (category === "all" ||
             product.category === category)

            &&

            (size === "all" ||
             product.sizes.includes(size))

            &&

            (color === "all" ||
             product.color === color)

            &&

            (brand === "all" ||
             product.brand === brand)

            &&

            (fabric === "all" ||
             product.fabric === fabric)

            &&

            (feature === "all" ||
             product.feature === feature)

        );

    });


    /* SIRALAMA */

    const sort =
        document.getElementById("sortSelect").value;


    if (sort === "low") {

        filtered.sort(
            (a, b) => a.price - b.price
        );

    }


    if (sort === "high") {

        filtered.sort(
            (a, b) => b.price - a.price
        );

    }


    /* ÜRÜN SAYISI */

    document.getElementById("productCount")
        .textContent =
        `${filtered.length} ürün gösteriliyor`;


    /* ÜRÜN YOK */

    if (filtered.length === 0) {

        list.innerHTML = "";

        document
            .getElementById("empty")
            .classList.add("show");

        return;

    }


    document
        .getElementById("empty")
        .classList.remove("show");


    /* HTML */

    list.innerHTML =
        filtered.map(product => {

            const isFavorite =
                favorites.includes(product.id);


            const discount =
                Math.round(
                    (1 -
                    product.price /
                    product.oldPrice) * 100
                );


            return `

                <article class="product">

                    <div class="product-image">

                        <button
                            class="favorite ${isFavorite ? "active" : ""}"
                            onclick="toggleFavorite(${product.id})"
                        >
                            ${isFavorite ? "♥" : "♡"}
                        </button>


                        <img
                            src="${product.image}"
                            alt="${product.name}"
                        >

                    </div>


                    <div class="product-info">

                        <div class="brand">
                            ${product.brand}
                        </div>


                        <div
                            class="product-name"
                            title="${product.name}"
                        >
                            ${product.name}
                        </div>


                        <div class="discount">

                            %${discount} İNDİRİM

                        </div>


                        <div class="price">

                            ${money(product.price)}

                        </div>


                        <div class="product-buttons">

                            <button
                                class="detail-button"
                                onclick="openProduct(${product.id})"
                            >
                                İncele
                            </button>


                            <button
                                class="add-cart"
                                onclick="addToCart(${product.id})"
                            >
                                Sepete Ekle
                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join("");



    updateCounts();

}


/* =========================
   FAVORİ
========================= */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                item => item !== id
            );

    }

    else {

        favorites.push(id);

    }


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    displayProducts();

}


/* =========================
   FAVORİLERİ GÖSTER
========================= */

function showFavorites() {

    if (favorites.length === 0) {

        alert("Henüz favori ürününüz yok.");

        return;

    }


    alert(
        `${favorites.length} favori ürününüz var.`
    );

}


/* =========================
   SEPETE EKLE
========================= */

function addToCart(id, size = "M") {

    const existing =
        cart.find(
            item =>
                item.id === id &&
                item.size === size
        );


    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            id: id,

            size: size,

            quantity: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCounts();

    displayCart();

    openCart();

}


/* =========================
   SEPETİ AÇ
========================= */

function openCart() {

    document
        .getElementById("cart")
        .classList.add("open");

    document
        .getElementById("cartBackground")
        .classList.add("show");

}


/* =========================
   SEPETİ KAPAT
========================= */

function closeCart() {

    document
        .getElementById("cart")
        .classList.remove("open");

    document
        .getElementById("cartBackground")
        .classList.remove("show");

}


/* =========================
   SEPETİ GÖSTER
========================= */

function displayCart() {

    const container =
        document.getElementById("cartProducts");


    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:70px 10px;
                color:#777;
            ">

                Sepetiniz boş.

            </div>

        `;

        document.getElementById("totalPrice")
            .textContent = money(0);

        return;

    }


    let total = 0;


    container.innerHTML =

        cart.map((item, index) => {

            const product =
                products.find(
                    p => p.id === item.id
                );


            total +=
                product.price *
                item.quantity;


            return `

                <div class="cart-item">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >


                    <div>

                        <h4>
                            ${product.brand}
                        </h4>

                        <p>
                            ${product.name}
                        </p>

                        <p>
                            Beden: ${item.size}
                            <br>
                            Adet: ${item.quantity}
                        </p>


                        <button
                            class="remove"
                            onclick="removeCart(${index})"
                        >
                            Ürünü kaldır
                        </button>

                    </div>


                    <strong>
                        ${money(
                            product.price *
                            item.quantity
                        )}
                    </strong>

                </div>

            `;

        }).join("");


    document.getElementById("totalPrice")
        .textContent = money(total);

}


/* =========================
   SEPETTEN SİL
========================= */

function removeCart(index) {

    cart.splice(index, 1);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    displayCart();

    updateCounts();

}


/* =========================
   SAYACLAR
========================= */

function updateCounts() {

    const favoriteCount =
        document.getElementById("favoriteCount");

    const cartCount =
        document.getElementById("cartCount");


    favoriteCount.textContent =
        favorites.length;


    cartCount.textContent =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    favoriteCount.classList.toggle(
        "show",
        favorites.length > 0
    );


    cartCount.classList.toggle(
        "show",
        cart.length > 0
    );

}


/* =========================
   ÜRÜN DETAYI
========================= */

function openProduct(id) {

    selectedProduct =
        products.find(
            product => product.id === id
        );


    document.getElementById("modalImage")
        .src = selectedProduct.image;


    document.getElementById("modalBrand")
        .textContent =
        selectedProduct.brand;


    document.getElementById("modalName")
        .textContent =
        selectedProduct.name;


    document.getElementById("modalDescription")
        .textContent =
        `${selectedProduct.color} renk, ` +
        `${selectedProduct.fabric} kumaş. ` +
        `Günlük kullanım için modern ve rahat tasarım.`;


    document.getElementById("modalPrice")
        .textContent =
        money(selectedProduct.price);


    document
        .getElementById("modalBackground")
        .classList.add("show");

}


/* =========================
   ÜRÜN DETAYINI KAPAT
========================= */

function closeProduct() {

    document
        .getElementById("modalBackground")
        .classList.remove("show");

}


/* =========================
   DETAYDAN SEPETE EKLE
========================= */

function addModalProduct() {

    const size =
        document.getElementById("modalSize").value;


    addToCart(
        selectedProduct.id,
        size
    );


    closeProduct();

}


/* =========================
   KATEGORİ
========================= */

function categoryFilter(category) {

    document.getElementById("categorySelect")
        .value = category;


    displayProducts();

}


/* =========================
   İNDİRİMLİLER
========================= */

function showSale() {

    document.getElementById("featureSelect")
        .value = "İndirimli";


    displayProducts();

}


/* =========================
   ÖDEME
========================= */

function checkout() {

    if (cart.length === 0) {

        alert("Sepetiniz boş.");

        return;

    }


    alert(
        "Demo site: ödeme sistemi henüz bağlanmadı."
    );

}


/* =========================
   FİLTRELERİ ÇALIŞTIR
========================= */

document
    .querySelectorAll(".filters select")
    .forEach(select => {

        select.addEventListener(
            "change",
            displayProducts
        );

    });


/* =========================
   ARAMA
========================= */

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        displayProducts
    );


/* =========================
   BAŞLANGIÇ
========================= */

displayProducts();

displayCart();

updateCounts();