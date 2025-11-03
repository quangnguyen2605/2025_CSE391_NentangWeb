// Product data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        brand: "iphone",
        price: 29990000,
        oldPrice: 34990000,
        specs: "256GB, A17 Pro, Camera 48MP",
        image: "📱"
    },
    {
        id: 2,
        name: "iPhone 14",
        brand: "iphone",
        price: 18990000,
        oldPrice: 22990000,
        specs: "128GB, A15 Bionic, Camera 12MP",
        image: "📱"
    },
    {
        id: 3,
        name: "Samsung Galaxy S24 Ultra",
        brand: "samsung",
        price: 27990000,
        oldPrice: 31990000,
        specs: "512GB, Snapdragon 8 Gen 3, Camera 200MP",
        image: "📱"
    },
    {
        id: 4,
        name: "Samsung Galaxy Z Fold 5",
        brand: "samsung",
        price: 35990000,
        oldPrice: 40990000,
        specs: "256GB, Snapdragon 8 Gen 2, Màn hình gập",
        image: "📱"
    },
    {
        id: 5,
        name: "Xiaomi 14 Pro",
        brand: "xiaomi",
        price: 17990000,
        oldPrice: 21990000,
        specs: "256GB, Snapdragon 8 Gen 3, Camera 50MP",
        image: "📱"
    },
    {
        id: 6,
        name: "Xiaomi Redmi Note 13 Pro",
        brand: "xiaomi",
        price: 7990000,
        oldPrice: 9990000,
        specs: "128GB, Dimensity 7200, Camera 200MP",
        image: "📱"
    },
    {
        id: 7,
        name: "OPPO Find X6 Pro",
        brand: "oppo",
        price: 22990000,
        oldPrice: 26990000,
        specs: "256GB, Snapdragon 8 Gen 2, Camera 50MP",
        image: "📱"
    },
    {
        id: 8,
        name: "OPPO Reno 10",
        brand: "oppo",
        price: 9990000,
        oldPrice: 12990000,
        specs: "256GB, Dimensity 7050, Camera 64MP",
        image: "📱"
    },
    {
        id: 9,
        name: "iPhone 13",
        brand: "iphone",
        price: 15990000,
        oldPrice: 19990000,
        specs: "128GB, A15 Bionic, Camera 12MP",
        image: "📱"
    },
    {
        id: 10,
        name: "Samsung Galaxy A54",
        brand: "samsung",
        price: 8990000,
        oldPrice: 10990000,
        specs: "128GB, Exynos 1380, Camera 50MP",
        image: "📱"
    },
    {
        id: 11,
        name: "Xiaomi 13T Pro",
        brand: "xiaomi",
        price: 12990000,
        oldPrice: 14990000,
        specs: "256GB, Dimensity 9200+, Camera 50MP",
        image: "📱"
    },
    {
        id: 12,
        name: "OPPO A78",
        brand: "oppo",
        price: 6490000,
        oldPrice: 7990000,
        specs: "128GB, Dimensity 700, Camera 50MP",
        image: "📱"
    }
];

// Cart data
let cart = [];

// Format currency
function formatCurrency(amount) {
    return amount.toLocaleString('vi-VN') + 'đ';
}

// Display products
function displayProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-brand">${product.brand.toUpperCase()}</div>
            <h3>${product.name}</h3>
            <p class="product-specs">${product.specs}</p>
            <div class="product-price">
                ${formatCurrency(product.price)}
                <span class="product-old-price">${formatCurrency(product.oldPrice)}</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Thêm vào giỏ hàng
            </button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter products
function filterProducts(brand) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (brand === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(product => product.brand === brand);
        displayProducts(filtered);
    }
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showNotification('Đã thêm vào giỏ hàng!');
}

// Update cart display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Giỏ hàng trống</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatCurrency(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Xóa</button>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatCurrency(total);
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');

    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsList = cart.map(item => `${item.name} x${item.quantity}`).join('\n');

    alert(`Đặt hàng thành công!\n\nSản phẩm:\n${itemsList}\n\nTổng cộng: ${formatCurrency(total)}\n\nCảm ơn bạn đã mua hàng!`);

    cart = [];
    updateCart();
    toggleCart();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize
displayProducts();
