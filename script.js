const products = [
    { 
        id: 1, 
        name: 'Smartphone Premium', 
        category: 'elektronik', 
        price: 5000000, 
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop'
    },
    { 
        id: 2, 
        name: 'Laptop Gaming', 
        category: 'elektronik', 
        price: 15000000, 
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop'
    },
    { 
        id: 3, 
        name: 'Kaos Premium', 
        category: 'fashion', 
        price: 150000, 
        image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop'
    },
    { 
        id: 4, 
        name: 'Sepatu Sneakers', 
        category: 'fashion', 
        price: 800000, 
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop'
    },
    { 
        id: 5, 
        name: 'Blender Modern', 
        category: 'rumah', 
        price: 500000, 
        image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&h=500&fit=crop'
    },
    { 
        id: 6, 
        name: 'Vacuum Cleaner', 
        category: 'rumah', 
        price: 2000000, 
        image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&h=500&fit=crop'
    },
    { 
        id: 7, 
        name: 'Headphone Wireless', 
        category: 'elektronik', 
        price: 1200000, 
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop'
    },
    { 
        id: 8, 
        name: 'Jam Tangan', 
        category: 'fashion', 
        price: 2500000, 
        image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
    },
    { 
        id: 9, 
        name: 'Celana Jeans', 
        category: 'fashion', 
        price: 350000, 
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop'
    },
    { 
        id: 10, 
        name: 'Celana Chino', 
        category: 'fashion', 
        price: 400000, 
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=500&fit=crop'
    },
    { 
        id: 11, 
        name: 'Celana Cargo', 
        category: 'fashion', 
        price: 450000, 
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=500&fit=crop'
    },
    { 
        id: 12, 
        name: 'Tablet Android', 
        category: 'elektronik', 
        price: 4500000, 
        image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop'
    },
    { 
        id: 13, 
        name: 'Smartwatch', 
        category: 'elektronik', 
        price: 3000000, 
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop'
    },
    { 
        id: 14, 
        name: 'Keyboard Mechanical', 
        category: 'elektronik', 
        price: 1500000, 
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop'
    },
    { 
        id: 15, 
        name: 'Mouse Gaming', 
        category: 'elektronik', 
        price: 800000, 
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop'
    },
    { 
        id: 16, 
        name: 'Speaker Bluetooth', 
        category: 'elektronik', 
        price: 1000000, 
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop'
    },
    { 
        id: 17, 
        name: 'Kamera Mirrorless', 
        category: 'elektronik', 
        price: 12000000, 
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop'
    },
    { 
        id: 19, 
        name: 'Jaket Hoodie', 
        category: 'fashion', 
        price: 350000, 
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop'
    },
    { 
        id: 20, 
        name: 'Jaket Kulit', 
        category: 'fashion', 
        price: 1200000, 
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
    },
    { 
        id: 21, 
        name: 'Kemeja Formal', 
        category: 'fashion', 
        price: 250000, 
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop'
    },
    { 
        id: 22, 
        name: 'Sweater Rajut', 
        category: 'fashion', 
        price: 300000, 
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=500&fit=crop'
    },
    { 
        id: 23, 
        name: 'Dress Casual', 
        category: 'fashion', 
        price: 400000, 
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop'
    },
    { 
        id: 24, 
        name: 'Tas Ransel', 
        category: 'fashion', 
        price: 600000, 
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
    },
    { 
        id: 27, 
        name: 'Microwave Oven', 
        category: 'rumah', 
        price: 2500000, 
        image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500&h=500&fit=crop'
    },
    { 
        id: 34, 
        name: 'Kulkas 2 Pintu', 
        category: 'rumah', 
        price: 5500000, 
        image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&h=500&fit=crop'
    },
];

let cart = [];
let currentFilter = 'all';
let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];

// Fungsi navigasi halaman
function showPage(pageName) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Tampilkan halaman yang dipilih
    document.getElementById('page-' + pageName).classList.add('active');
    
    // Update tampilan riwayat jika halaman riwayat dibuka
    if (pageName === 'history') {
        renderPurchaseHistory();
    }
    
    // Scroll ke atas
    window.scrollTo(0, 0);
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    const filtered = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts(category) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    renderProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">Keranjang masih kosong</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                <div class="cart-item-info">
                    <div style="font-weight: bold;">${item.name}</div>
                    <div>Rp ${item.price.toLocaleString('id-ID')}</div>
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                        <button onclick="decreaseQuantity(${item.id})" style="background: #ddd; color: #333; border: none; width: 25px; height: 25px; border-radius: 5px; cursor: pointer; font-weight: bold;">-</button>
                        <span style="font-weight: bold;">${item.quantity}</span>
                        <button onclick="increaseQuantity(${item.id})" style="background: #667eea; color: white; border: none; width: 25px; height: 25px; border-radius: 5px; cursor: pointer; font-weight: bold;">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" style="background: #ff4444; color: white; border: none; padding: 0.5rem; border-radius: 5px; cursor: pointer;">Hapus</button>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString('id-ID');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCart();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
            updateCart();
        } else {
            removeFromCart(productId);
        }
    }
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

function checkout() {
    if (cart.length === 0) {
        alert('Keranjang belanja masih kosong!');
        return;
    }
    
    // Tampilkan pilihan metode pembayaran
    const paymentMethod = prompt(
        'Pilih Metode Pembayaran:\n\n' +
        '1. Transfer Bank (BCA, Mandiri, BNI)\n' +
        '2. E-Wallet (GoPay, OVO, Dana)\n' +
        '3. COD (Cash on Delivery)\n' +
        '4. Kartu Kredit/Debit\n\n' +
        'Masukkan nomor pilihan (1-4):'
    );
    
    if (!paymentMethod || !['1', '2', '3', '4'].includes(paymentMethod)) {
        alert('Metode pembayaran tidak valid!');
        return;
    }
    
    const paymentMethods = {
        '1': 'Transfer Bank',
        '2': 'E-Wallet',
        '3': 'COD (Cash on Delivery)',
        '4': 'Kartu Kredit/Debit'
    };
    
    const selectedPayment = paymentMethods[paymentMethod];
    
    // Simpan ke riwayat pembelian
    const purchase = {
        id: Date.now(),
        date: new Date().toLocaleString('id-ID'),
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'Selesai',
        paymentMethod: selectedPayment
    };
    
    purchaseHistory.unshift(purchase);
    localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));
    
    alert(`Terima kasih! Pesanan Anda sedang diproses.\n\nMetode Pembayaran: ${selectedPayment}\nTotal: Rp ${purchase.total.toLocaleString('id-ID')}`);
    cart = [];
    updateCart();
    toggleCart();
}

function renderPurchaseHistory() {
    const historyContainer = document.getElementById('purchase-history');
    
    if (purchaseHistory.length === 0) {
        historyContainer.innerHTML = '<div class="history-empty">Belum ada riwayat pembelian</div>';
        return;
    }
    
    historyContainer.innerHTML = purchaseHistory.map(purchase => `
        <div class="history-item">
            <div class="history-header">
                <div>
                    <strong>Order #${purchase.id}</strong>
                    <div class="history-date">${purchase.date}</div>
                    <div style="color: #667eea; font-size: 0.9rem; margin-top: 0.3rem;">
                        💳 ${purchase.paymentMethod || 'Belum dipilih'}
                    </div>
                </div>
                <div class="history-status">${purchase.status}</div>
            </div>
            <div class="history-products">
                ${purchase.items.map(item => `
                    <div class="history-product-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div style="flex: 1;">
                            <div style="font-weight: bold;">${item.name}</div>
                            <div style="color: #666; font-size: 0.9rem;">
                                Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="history-total">
                Total: Rp ${purchase.total.toLocaleString('id-ID')}
            </div>
        </div>
    `).join('');
}

function handleContactForm(event) {
    event.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim. Tim kami akan segera menghubungi Anda.');
    event.target.reset();
    return false;
}

// Inisialisasi
renderProducts();
showPage('home');