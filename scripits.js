
// Fetch Products from Backend
async function fetchProducts() {
    const response = await fetch('fetch_products.php');
    const products = await response.json();
    const productList = document.getElementById('productList');
    productList.innerHTML = '';

    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p><strong>Price: $${product.price}</strong></p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

// Add Item to Cart
async function addToCart(productId) {
    const response = await fetch('add_to_cart.php', {
        method: 'POST',
        body: new URLSearchParams({ product_id: productId, quantity: 1 }),
    });
    const result = await response.json();
    alert(result.message);
}

// Fetch Cart Items
async function fetchCart() {
    const response = await fetch('fetch_cart.php');
    const cartItems = await response.json();
    const cartContainer = document.getElementById('cartItems');
    cartContainer.innerHTML = '';

    let total = 0;
    cartItems.forEach(item => {
        total += item.price * item.quantity;
        cartContainer.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>Price: $${item.price} x ${item.quantity}</p>
            </div>
        `;
    });

    document.getElementById('totalPrice').innerText = "Total:$${total.toFixed(2) }";
}