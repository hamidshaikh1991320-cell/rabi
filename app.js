// Al-Rabea Olive Oil Website - Core JavaScript Logic

// Product Dataset
const products = [
    // Glass Bottles
    {
        id: 'glass-1l',
        nameUr: '1 لیٹر (کانچ کی بوتل)',
        nameEn: '1 Liter (Glass Bottle)',
        category: 'glass',
        price: 4500,
        image: 'assets/product_board.jpg',
        badge: 'کانچ کی بوتل',
        badgeClass: 'glass'
    },
    {
        id: 'glass-750ml',
        nameUr: '750 ملی لیٹر (کانچ کی بوتل)',
        nameEn: '750ml (Glass Bottle)',
        category: 'glass',
        price: 3500,
        image: 'assets/product_board.jpg',
        badge: 'کانچ کی بوتل',
        badgeClass: 'glass'
    },
    {
        id: 'glass-500ml',
        nameUr: 'آدھا لیٹر (کانچ کی بوتل)',
        nameEn: 'Half Liter (Glass Bottle)',
        category: 'glass',
        price: 2300,
        image: 'assets/product_board.jpg',
        badge: 'کانچ کی بوتل',
        badgeClass: 'glass'
    },
    {
        id: 'glass-250ml',
        nameUr: '250 ملی لیٹر (کانچ کی بوتل)',
        nameEn: '250ml (Glass Bottle)',
        category: 'glass',
        price: 1250,
        image: 'assets/product_board.jpg',
        badge: 'کانچ کی بوتل',
        badgeClass: 'glass'
    },
    {
        id: 'glass-small',
        nameUr: 'چھوٹی پیکنگ (کانچ کی بوتل)',
        nameEn: 'Small Packing (Glass Bottle - ~120ml)',
        category: 'small',
        price: 650,
        image: 'assets/product_small.png',
        badge: 'چھوٹی پیکنگ',
        badgeClass: 'small-pack'
    },
    
    // Plastic Bottles
    {
        id: 'plastic-1l',
        nameUr: '1 لیٹر (پلاسٹک کی بوتل)',
        nameEn: '1 Liter (Plastic Bottle)',
        category: 'plastic',
        price: 4200,
        image: 'assets/product_board.jpg',
        badge: 'پلاسٹک کی بوتل',
        badgeClass: 'plastic'
    },
    {
        id: 'plastic-500ml',
        nameUr: 'آدھا لیٹر (پلاسٹک کی بوتل)',
        nameEn: 'Half Liter (Plastic Bottle)',
        category: 'plastic',
        price: 2100,
        image: 'assets/product_board.jpg',
        badge: 'پلاسٹک کی بوتل',
        badgeClass: 'plastic'
    },
    {
        id: 'plastic-250ml',
        nameUr: '250 ملی لیٹر (پلاسٹک کی بوتل)',
        nameEn: '250ml (Plastic Bottle)',
        category: 'plastic',
        price: 1050,
        image: 'assets/product_board.jpg',
        badge: 'پلاسٹک کی بوتل',
        badgeClass: 'plastic'
    },
    {
        id: 'plastic-small',
        nameUr: 'چھوٹی پیکنگ (پلاسٹک کی بوتل)',
        nameEn: 'Small Packing (Plastic Bottle - ~120ml)',
        category: 'small',
        price: 500,
        image: 'assets/product_small.png',
        badge: 'چھوٹی پیکنگ',
        badgeClass: 'small-pack'
    }
];

// Shopping Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartTrigger = document.getElementById('cart-trigger');
const cartClose = document.getElementById('cart-close');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartItemsQty = document.getElementById('cart-items-qty');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCountBadge = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const hamburgerMenu = document.getElementById('hamburger-menu');
const navMenu = document.getElementById('nav-menu');

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    // Load Cart from localStorage
    const savedCart = localStorage.getItem('alrabea_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    // Render all products initially
    renderProducts('all');
    updateCartUI();
    
    // Set up product category tabs
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            const tabBtn = e.currentTarget;
            tabBtn.classList.add('active');
            
            // Filter and render
            const category = tabBtn.getAttribute('data-tab');
            renderProducts(category);
        });
    });

    // Cart Sidebar Toggle
    cartTrigger.addEventListener('click', toggleCart);
    cartClose.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) toggleCart();
    });

    // Checkout Order Booking Action
    checkoutBtn.addEventListener('click', handleCheckout);

    // Mobile Hamburger Menu Action
    hamburgerMenu.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        hamburgerMenu.querySelector('i').classList.toggle('fa-bars');
        hamburgerMenu.querySelector('i').classList.toggle('fa-times');
    });

    // Close menu when link is clicked (mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.style.display = 'none';
                hamburgerMenu.querySelector('i').classList.add('fa-bars');
                hamburgerMenu.querySelector('i').classList.remove('fa-times');
            }
        });
    });
});

// Render Products Grid
function renderProducts(categoryFilter) {
    productsGrid.innerHTML = '';
    
    const filteredProducts = categoryFilter === 'all' 
        ? products 
        : products.filter(p => p.category === categoryFilter);
        
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <span class="product-badge ${product.badgeClass}">${product.badge}</span>
                <img src="${product.image}" alt="${product.nameUr}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-title-en">${product.nameEn}</span>
                <h3 class="product-title-ur">${product.nameUr}</h3>
                <div class="product-meta">
                    <i class="fa-solid fa-check-circle text-gold" style="font-size: 0.8rem;"></i>
                    <span>خالص زیتون کا تیل</span>
                </div>
                <div class="product-price-box">
                    <span class="product-price-label">قیمت:</span>
                    <div class="product-price">
                        ${product.price.toLocaleString()}<span>روپے</span>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-buy-now" onclick="buyNowDirect('${product.id}')">
                        <i class="fa-brands fa-whatsapp"></i>
                        <span>ابھی خریدیں</span>
                    </button>
                    <button class="btn-add-cart" onclick="addToCart('${product.id}')" title="کارٹ میں شامل کریں">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Open/Close Cart Sidebar
function toggleCart() {
    cartOverlay.classList.toggle('active');
}

// Add Item to Shopping Cart
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            nameUr: product.nameUr,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showToast(`"${product.nameUr}" شاپنگ کارٹ میں شامل کر دیا گیا ہے!`);
};

// Direct Individual Buy Button - Generates WhatsApp message for a single item
window.buyNowDirect = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const proprietorName = "محمود یوسفی";
    const waNumber = "923013718965"; // International Format without '+'

    // Build polite Urdu WhatsApp message
    const message = `السلام علیکم! میں الربیع زیتون کا تیل خریدنا چاہتا ہوں۔
\n*پروڈکٹ کی تفصیل:*
🔹 پروڈکٹ کا نام: ${product.nameUr}
🔹 قیمت: ${product.price.toLocaleString()} روپے
🔹 مقدار: 1 بوتل

*ادائیگی کا طریقہ کار:* میزان بینک یا ایزی پیسہ / جاز کیش اکاؤنٹ
\nبرائے مہربانی میرا آرڈر کنفرم کریں۔ شکریہ!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
    
    // Open in a new tab
    window.open(waUrl, '_blank');
};

// Update Cart Sidebar UI
function updateCartUI() {
    // Update Cart counter badges
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.textContent = totalQty;
    cartItemsQty.textContent = totalQty;
    
    // Calculate Total Price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = totalPrice.toLocaleString();
    
    // Render Cart Items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fa-solid fa-shopping-basket empty-cart-icon"></i>
                <p style="font-weight: 600;">آپ کا شاپنگ کارٹ خالی ہے!</p>
                <p style="font-size: 0.85rem;">کوئی پروڈکٹ منتخب کر کے شامل کریں۔</p>
            </div>
        `;
        checkoutBtn.style.opacity = '0.6';
        checkoutBtn.style.pointerEvents = 'none';
        return;
    }
    
    checkoutBtn.style.opacity = '1';
    checkoutBtn.style.pointerEvents = 'all';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.nameUr}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.nameUr}</h4>
                <span class="cart-item-price">${item.price.toLocaleString()} روپے</span>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controller">
                    <button class="qty-btn" onclick="updateItemQty('${item.id}', -1)" aria-label="کم کریں">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateItemQty('${item.id}', 1)" aria-label="بڑھائیں">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <button class="cart-item-remove" onclick="removeCartItem('${item.id}')">
                    <i class="fa-solid fa-trash-can"></i>
                    <span>حذف کریں</span>
                </button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
}

// Modify quantity in cart
window.updateItemQty = function(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeCartItem(productId);
    } else {
        saveCart();
        updateCartUI();
    }
};

// Remove item from cart
window.removeCartItem = function(productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index > -1) {
        const name = cart[index].nameUr;
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
        showToast(`"${name}" شاپنگ کارٹ سے نکال دیا گیا ہے`);
    }
};

// Save Cart to local storage
function saveCart() {
    localStorage.setItem('alrabea_cart', JSON.stringify(cart));
}

// Checkout Formatted Message to WhatsApp
function handleCheckout() {
    if (cart.length === 0) return;
    
    const waNumber = "923013718965";
    
    let orderDetails = '';
    let totalOrderPrice = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalOrderPrice += itemTotal;
        orderDetails += `🟢 ${index + 1}. ${item.nameUr}\n   مقدار: ${item.quantity} بوتل\n   قیمت: ${item.price.toLocaleString()} روپے x ${item.quantity} = ${itemTotal.toLocaleString()} روپے\n\n`;
    });
    
    const message = `السلام علیکم! میں الربیع زیتون کا تیل کا آرڈر دینا چاہتا ہوں۔

*آرڈر کی تفصیلات:*
-------------------------------------------
${orderDetails}-------------------------------------------
*کل رقم (Total Bill):* ${totalOrderPrice.toLocaleString()} روپے

*ادائیگی کا طریقہ کار:* میزان بینک یا جاز کیش / ایزی پیسہ اکاؤنٹ
\n*خریدار کی تفصیلات:*
📝 نام: [اپنا نام یہاں لکھیں]
🏠 پتہ (Address): [اپنا پتہ یہاں لکھیں]
📞 رابطہ نمبر: [اپنا متبادل نمبر یہاں لکھیں]

برائے مہربانی اس آرڈر کی تصدیق فرمائیں۔ شکریہ!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
    
    window.open(waUrl, '_blank');
}

// Clipboard copying utility
window.copyText = function(elementId, label) {
    const text = document.getElementById(elementId).innerText;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} " ${text} " کامیابی سے کاپی ہو گیا ہے!`);
    }).catch(err => {
        console.error('Copy failed: ', err);
        showToast('کاپی کرنے میں ناکامی ہوئی، براہ کرم دستی طور پر کاپی کریں');
    });
};

// Toast message notification popups
function showToast(message) {
    const toastContainer = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fa-solid fa-circle-check text-gold"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Remove toast after animation completes
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
