/**
 * FitCoach Pro - Shop JavaScript
 * Author: FitCoach Pro Team
 * Version: 1.0
 */

document.addEventListener('DOMContentLoaded', function() {
    initShop();
});

function initShop() {
    // Initialize shop components
    loadProducts();
    initCart();
    initFilters();
    initProductModal();
}

// Products data (in a real app, this would come from a database)
const products = [
    {
        id: 1,
        name: 'Proteína Whey Premium',
        category: 'supplements',
        price: 39.99,
        oldPrice: 49.99,
        rating: 4.8,
        image: 'img/products/protein.jpg',
        description: 'Proteína de suero de alta calidad para una recuperación muscular óptima.',
        features: ['30g de proteína por porción', 'Bajo en carbohidratos', 'Sin azúcares añadidos', 'Sabor chocolate'],
        stock: 15
    },
    {
        id: 2,
        name: 'Mancuernas Ajustables 24kg',
        category: 'equipment',
        price: 129.99,
        oldPrice: null,
        rating: 4.6,
        image: 'img/products/dumbbells.jpg',
        description: 'Mancuernas ajustables de alta calidad para entrenamientos en casa.',
        features: ['Ajustables de 2kg a 24kg', 'Mecanismo de bloqueo seguro', 'Empuñadura ergonómica', 'Incluye soporte'],
        stock: 8
    },
    {
        id: 3,
        name: 'Camiseta Técnica FitCoach',
        category: 'clothing',
        price: 24.99,
        oldPrice: 29.99,
        rating: 4.5,
        image: 'img/products/tshirt.jpg',
        description: 'Camiseta técnica de alto rendimiento para entrenamientos intensos.',
        features: ['Tejido transpirable', 'Secado rápido', 'Anti-olor', 'Disponible en varios colores'],
        stock: 20
    },
    {
        id: 4,
        name: 'Banda de Resistencia Set',
        category: 'accessories',
        price: 19.99,
        oldPrice: null,
        rating: 4.7,
        image: 'img/products/bands.jpg',
        description: 'Set de 5 bandas de resistencia para entrenamientos versátiles.',
        features: ['5 niveles de resistencia', 'Material duradero', 'Incluye bolsa de transporte', 'Guía de ejercicios'],
        stock: 25
    },
    {
        id: 5,
        name: 'Pre-Workout Energy Boost',
        category: 'supplements',
        price: 29.99,
        oldPrice: 34.99,
        rating: 4.4,
        image: 'img/products/preworkout.jpg',
        description: 'Fórmula pre-entrenamiento para máxima energía y concentración.',
        features: ['Cafeína + L-Teanina', 'Beta-Alanina', 'Sin azúcares añadidos', 'Sabor frutas del bosque'],
        stock: 12
    },
    {
        id: 6,
        name: 'Esterilla de Yoga Premium',
        category: 'accessories',
        price: 34.99,
        oldPrice: null,
        rating: 4.9,
        image: 'img/products/yoga-mat.jpg',
        description: 'Esterilla de yoga antideslizante de alta densidad.',
        features: ['6mm de grosor', 'Material ecológico', 'Superficie antideslizante', 'Incluye correa de transporte'],
        stock: 18
    }
];

// Load products
function loadProducts() {
    const productsContainer = document.getElementById('shopProducts');
    
    if (!productsContainer) return;
    
    // Clear container
    productsContainer.innerHTML = '';
    
    // Get active filter
    const activeFilter = document.querySelector('.shop-filter.active')?.dataset.category || 'all';
    
    // Filter products
    const filteredProducts = activeFilter === 'all' 
        ? products 
        : products.filter(product => product.category === activeFilter);
    
    // Check if no products match filter
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '<p class="no-products">No hay productos disponibles en esta categoría.</p>';
        return;
    }
    
    // Add products to container
    filteredProducts.forEach(product => {
        const productEl = document.createElement('div');
        productEl.className = 'product-card reveal';
        productEl.setAttribute('data-product-id', product.id);
        
        // Check if product is on sale
        const onSale = product.oldPrice !== null;
        
        productEl.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${onSale ? '<span class="product-badge sale">Oferta</span>' : ''}
                ${product.stock < 10 ? '<span class="product-badge stock">¡Últimas unidades!</span>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-rating">
                    ${getRatingStars(product.rating)}
                    <span class="rating-value">${product.rating}</span>
                </div>
                <div class="product-price">
                    <span class="current-price" data-price="${product.price}">€${product.price.toFixed(2)}</span>
                    ${onSale ? `<span class="old-price" data-price="${product.oldPrice}">€${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Añadir
                    </button>
                    <button class="btn btn-outline view-product" data-product-id="${product.id}">
                        <i class="fas fa-eye"></i> Ver
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productEl);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.productId);
            addToCart(productId, 1);
        });
    });
    
    document.querySelectorAll('.view-product').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.productId);
            openProductModal(productId);
        });
    });
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            openProductModal(productId);
        });
    });
}

// Get category name
function getCategoryName(category) {
    const categories = {
        'supplements': 'Suplementos',
        'equipment': 'Equipamiento',
        'clothing': 'Ropa',
        'accessories': 'Accesorios'
    };
    
    return categories[category] || category;
}

// Get rating stars
function getRatingStars(rating) {
    let stars = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Initialize cart
function initCart() {
    // Cart data
    let cart = JSON.parse(localStorage.getItem('fitcoach_cart')) || [];
    
    // Update cart count
    updateCartCount();
    
    // Add to cart function
    window.addToCart = function(productId, quantity) {
        const product = products.find(p => p.id === productId);
        
        if (!product) return;
        
        // Check if product is already in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            // Update quantity
            existingItem.quantity += quantity;
        } else {
            // Add new item
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        // Save cart to localStorage
        localStorage.setItem('fitcoach_cart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Update cart sidebar
        updateCartSidebar();
        
        // Show success message
        window.showToast(`${product.name} añadido al carrito`, 'success');
    };
    
    // Remove from cart function
    window.removeFromCart = function(productId) {
        // Remove item from cart
        cart = cart.filter(item => item.id !== productId);
        
        // Save cart to localStorage
        localStorage.setItem('fitcoach_cart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Update cart sidebar
        updateCartSidebar();
        
        // Show success message
        window.showToast('Producto eliminado del carrito', 'info');
    };
    
    // Update cart count
    function updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        
        if (!cartCount) return;
        
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        
        cartCount.textContent = count;
        
        if (count > 0) {
            cartCount.classList.add('active');
        } else {
            cartCount.classList.remove('active');
        }
    }
    
    // Update cart sidebar
    function updateCartSidebar() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartActions = document.getElementById('cartActions');
        
        if (!cartItems || !cartTotal || !cartEmpty || !cartActions) return;
        
        // Clear cart items
        cartItems.innerHTML = '';
        
        // Check if cart is empty
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartActions.style.display = 'none';
            cartTotal.textContent = '€0.00';
            return;
        }
        
        // Hide empty message and show actions
        cartEmpty.style.display = 'none';
        cartActions.style.display = 'flex';
        
        // Add items to cart
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <div class="cart-item-price">€${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-product-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-product-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-product-id="${item.id}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Calculate total
        const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        cartTotal.textContent = `€${total.toFixed(2)}`;
        
        // Add event listeners
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.dataset.productId);
                removeFromCart(productId);
            });
        });
        
        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.dataset.productId);
                const item = cart.find(item => item.id === productId);
                
                if (item.quantity > 1) {
                    item.quantity--;
                    localStorage.setItem('fitcoach_cart', JSON.stringify(cart));
                    updateCartCount();
                    updateCartSidebar();
                }
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.dataset.productId);
                const item = cart.find(item => item.id === productId);
                
                item.quantity++;
                localStorage.setItem('fitcoach_cart', JSON.stringify(cart));
                updateCartCount();
                updateCartSidebar();
            });
        });
        
        // Checkout button
        document.getElementById('checkoutBtn').addEventListener('click', function() {
            // In a real application, this would redirect to a checkout page
            window.showToast('Redirigiendo a la página de pago...', 'info');
            
            // For demo purposes, clear cart after 2 seconds
            setTimeout(() => {
                cart = [];
                localStorage.setItem('fitcoach_cart', JSON.stringify(cart));
                updateCartCount();
                updateCartSidebar();
                
                // Close cart sidebar
                document.getElementById('cartSidebar').classList.remove('active');
                document.getElementById('overlay').classList.remove('active');
                document.body.style.overflow = '';
                
                window.showToast('¡Compra completada con éxito!', 'success');
            }, 2000);
        });
        
        // Clear cart button
        document.getElementById('clearCartBtn').addEventListener('click', function() {
            cart = [];
            localStorage.setItem('fitcoach_cart', JSON.stringify(cart));
            updateCartCount();
            updateCartSidebar();
            
            window.showToast('Carrito vaciado', 'info');
        });
    }
    
    // Initial update
    updateCartSidebar();
}

// Initialize filters
function initFilters() {
    const filters = document.querySelectorAll('.shop-filter');
    
    if (filters.length === 0) return;
    
    filters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remove active class from all filters
            filters.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked filter
            this.classList.add('active');
            
            // Load products with filter
            loadProducts();
        });
    });
}

// Initialize product modal
function initProductModal() {
    const productModal = document.getElementById('productModal');
    const productModalClose = document.getElementById('productModalClose');
    const overlay = document.getElementById('overlay');
    
    if (!productModal || !productModalClose || !overlay) return;
    
    // Close modal
    productModalClose.addEventListener('click', closeProductModal);
    overlay.addEventListener('click', closeProductModal);
    
    function closeProductModal() {
        productModal.classList.remove('active');
        if (!document.querySelector('.nav-menu.active') && !document.querySelector('.cart-sidebar.active') && !document.querySelector('#userModal.active') && !document.querySelector('#aiChatModal.active')) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // Open product modal
    window.openProductModal = function(productId) {
        const product = products.find(p => p.id === productId);
        
        if (!product) return;
        
        const productContent = document.getElementById('productModalContent');
        
        // Check if product is on sale
        const onSale = product.oldPrice !== null;
        
        productContent.innerHTML = `
            <div class="product-modal-image">
                <img src="${product.image}" alt="${product.name}">
                ${onSale ? '<span class="product-badge sale">Oferta</span>' : ''}
                ${product.stock < 10 ? '<span class="product-badge stock">¡Últimas unidades!</span>' : ''}
            </div>
            <div class="product-modal-info">
                <h2 class="product-modal-name">${product.name}</h2>
                <div class="product-modal-category">${getCategoryName(product.category)}</div>
                <div class="product-modal-rating">
                    ${getRatingStars(product.rating)}
                    <span class="rating-value">${product.rating}</span>
                </div>
                <div class="product-modal-price">
                    <span class="current-price" data-price="${product.price}">€${product.price.toFixed(2)}</span>
                    ${onSale ? `<span class="old-price" data-price="${product.oldPrice}">€${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-modal-description">
                    <p>${product.description}</p>
                </div>
                <div class="product-modal-features">
                    <h4>Características:</h4>
                    <ul>
                        ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="product-modal-stock">
                    <span class="stock-label">Disponibilidad:</span>
                    <span class="stock-value ${product.stock < 10 ? 'low' : ''}">${product.stock} unidades</span>
                </div>
                <div class="product-modal-quantity">
                    <span class="quantity-label">Cantidad:</span>
                    <div class="quantity-selector">
                        <button class="quantity-btn minus" id="modalQuantityMinus">-</button>
                        <span class="quantity" id="modalQuantity">1</span>
                        <button class="quantity-btn plus" id="modalQuantityPlus">+</button>
                    </div>
                </div>
                <div class="product-modal-actions">
                    <button class="btn btn-primary" id="modalAddToCart">
                        <i class="fas fa-shopping-cart"></i> Añadir al carrito
                    </button>
                    <button class="btn btn-outline" id="modalBuyNow">
                        <i class="fas fa-bolt"></i> Comprar ahora
                    </button>
                </div>
            </div>
        `;
        
        // Show modal
        productModal.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Quantity buttons
        let quantity = 1;
        
        document.getElementById('modalQuantityMinus').addEventListener('click', function() {
            if (quantity > 1) {
                quantity--;
                document.getElementById('modalQuantity').textContent = quantity;
            }
        });
        
        document.getElementById('modalQuantityPlus').addEventListener('click', function() {
            if (quantity < product.stock) {
                quantity++;
                document.getElementById('modalQuantity').textContent = quantity;
            }
        });
        
        // Add to cart button
        document.getElementById('modalAddToCart').addEventListener('click', function() {
            addToCart(product.id, quantity);
            closeProductModal();
        });
        
        // Buy now button
        document.getElementById('modalBuyNow').addEventListener('click', function() {
            addToCart(product.id, quantity);
            
            // Close modal
            closeProductModal();
            
            // Open cart sidebar
            document.getElementById('cartSidebar').classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    };
}