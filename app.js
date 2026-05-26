// =====================
// LOGIN CHECK
// =====================

let user = JSON.parse(localStorage.getItem("loggedUser"));

if (!user) {
    alert("Please login first");
    window.location.href = "login.html";
}

// =====================
// DATA STORAGE
// =====================

let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let sales = JSON.parse(localStorage.getItem("sales")) || [];

// =====================
// SAVE DATA
// =====================

function save() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("sales", JSON.stringify(sales));
}

// =====================
// LOGOUT
// =====================

function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "login.html";
}

// =====================
// ADD PRODUCT (ADMIN ONLY)
// =====================

function addProduct() {

    if (user.role !== "admin") {
        alert("Only admin can add products");
        return;
    }

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let stock = document.getElementById("stock").value;

    products.push({
        id: Date.now(),
        name,
        price: Number(price),
        stock: Number(stock)
    });

    save();
    renderProducts();
}

// =====================
// DISPLAY PRODUCTS
// =====================

function renderProducts() {

    let list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(p => {
        list.innerHTML += `
        <div class="item">
            <span>${p.name} - ₱${p.price} (Stock: ${p.stock})</span>
            <div>
                <button onclick="addToCart(${p.id})">Add</button>
                <button onclick="deleteProduct(${p.id})">Delete</button>
            </div>
        </div>
        `;
    });
}

// =====================
// DELETE PRODUCT
// =====================

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    save();
    renderProducts();
}

// =====================
// ADD TO CART
// =====================

function addToCart(id) {

    let product = products.find(p => p.id === id);

    if (!product || product.stock <= 0) {
        alert("Out of stock");
        return;
    }

    cart.push({
        id: product.id,
        name: product.name,
        price: product.price
    });

    product.stock -= 1;

    save();
    renderProducts();
    renderCart();
}

// =====================
// CART DISPLAY
// =====================

function renderCart() {

    let list = document.getElementById("cartList");
    list.innerHTML = "";

    let total = 0;

    cart.forEach((c, index) => {

        total += c.price;

        list.innerHTML += `
        <div class="item">
            <span>${c.name} - ₱${c.price}</span>
            <button onclick="removeCart(${index})">Remove</button>
        </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

// =====================
// REMOVE CART ITEM
// =====================

function removeCart(index) {
    cart.splice(index, 1);
    save();
    renderCart();
}

// =====================
// CHECKOUT
// =====================

function checkout() {

    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price, 0);

    sales.push({
        id: Date.now(),
        items: cart,
        total: total
    });

    cart = [];

    save();
    renderCart();

    alert("Checkout successful! Total: ₱" + total);
}

// =====================
// INIT
// =====================

renderProducts();
renderCart();