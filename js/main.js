/**
 * FitCoach Pro - Main JavaScript
 * Author: FitCoach Pro Team
 * Version: 1.0
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPreloader();
    initNavigation();
    initScrollEffects();
    initModals();
    initBackToTop();
});

// Preloader
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 300);
        }, 500);
    });
}

// Navigation
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navClose = document.getElementById('navClose');
    const navLinks = document.querySelectorAll('.nav-link');
    const overlay = document.getElementById('overlay');
    
    // Toggle navigation menu
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close navigation menu
    navClose.addEventListener('click', closeNavMenu);
    overlay.addEventListener('click', closeNavMenu);
    
    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeNavMenu);
    });
    
    function closeNavMenu() {
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Change header background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Active link based on scroll position
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-link[href*=' + sectionId + ']').classList.add('active');
            } else {
                document.querySelector('.nav-link[href*=' + sectionId + ']').classList.remove('active');
            }
        });
    });
    
    // Shopping cart sidebar
    const cartIcon = document.querySelector('.cart-icon');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartClose = document.getElementById('cartClose');
    
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    cartClose.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', closeCartSidebar);
    
    function closeCartSidebar() {
        cartSidebar.classList.remove('active');
        if (!navMenu.classList.contains('active')) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // User modal
    const userIcon = document.querySelector('.user-icon');
    const userModal = document.getElementById('userModal');
    const userModalClose = document.getElementById('userModalClose');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    userIcon.addEventListener('click', () => {
        userModal.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    userModalClose.addEventListener('click', closeUserModal);
    overlay.addEventListener('click', closeUserModal);
    
    function closeUserModal() {
        userModal.classList.remove('active');
        if (!navMenu.classList.contains('active') && !cartSidebar.classList.contains('active')) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tabId + 'Tab').classList.add('active');
        });
    });
    
    // Currency selector
    const currencySelector = document.getElementById('currency');
    
    currencySelector.addEventListener('change', () => {
        const currency = currencySelector.value;
        updatePrices(currency);
    });
    
    // Auto-detect user's country and set currency
    try {
        fetch('https://ipapi.co/json/')
            .then(response => response.json())
            .then(data => {
                const userCurrency = getCurrencyByCountry(data.country_code);
                if (userCurrency) {
                    currencySelector.value = userCurrency;
                    updatePrices(userCurrency);
                }
            })
            .catch(error => console.error('Error detecting user location:', error));
    } catch (error) {
        console.error('Error in currency detection:', error);
    }
    
    function getCurrencyByCountry(countryCode) {
        const currencyMap = {
            'US': 'USD',
            'GB': 'GBP',
            'EU': 'EUR',
            'ES': 'EUR',
            'FR': 'EUR',
            'DE': 'EUR',
            'IT': 'EUR',
            // Add more countries as needed
        };
        
        return currencyMap[countryCode] || 'EUR';
    }
    
    function updatePrices(currency) {
        const exchangeRates = {
            'EUR': 1,
            'USD': 1.1,
            'GBP': 0.85
        };
        
        const currencySymbols = {
            'EUR': '€',
            'USD': '$',
            'GBP': '£'
        };
        
        const priceElements = document.querySelectorAll('.current-price, .old-price');
        
        priceElements.forEach(element => {
            const originalPrice = element.getAttribute('data-price') || element.textContent.replace(/[^0-9.]/g, '');
            
            if (!element.getAttribute('data-price')) {
                element.setAttribute('data-price', originalPrice);
            }
            
            const convertedPrice = (parseFloat(originalPrice) * exchangeRates[currency]).toFixed(2);
            element.textContent = currencySymbols[currency] + convertedPrice;
        });
    }
}

// Scroll effects
function initScrollEffects() {
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    function reveal() {
        revealElements.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', reveal);
    reveal(); // Initial check
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Modals
function initModals() {
    // AI Chat Modal
    const openAiChat = document.getElementById('openAiChat');
    const aiChatModal = document.getElementById('aiChatModal');
    const aiChatClose = document.getElementById('aiChatClose');
    const overlay = document.getElementById('overlay');
    
    openAiChat.addEventListener('click', () => {
        aiChatModal.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    aiChatClose.addEventListener('click', closeAiChatModal);
    overlay.addEventListener('click', closeAiChatModal);
    
    function closeAiChatModal() {
        aiChatModal.classList.remove('active');
        if (!document.querySelector('.nav-menu.active') && !document.querySelector('.cart-sidebar.active') && !document.querySelector('#userModal.active')) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // Form submissions
    const contactForm = document.getElementById('contactForm');
    const bookingForm = document.getElementById('bookingForm');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleFormSubmit);
    }
    
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // In a real application, you would send the form data to a server
        // For this demo, we'll just show a success message
        
        const formId = e.target.id;
        let successMessage = 'Formulario enviado con éxito';
        
        switch (formId) {
            case 'contactForm':
                successMessage = '¡Mensaje enviado! Te responderemos pronto.';
                break;
            case 'bookingForm':
                successMessage = '¡Reserva confirmada! Te hemos enviado un email con los detalles.';
                break;
            case 'loginForm':
                successMessage = '¡Inicio de sesión exitoso!';
                break;
            case 'registerForm':
                successMessage = '¡Registro completado! Bienvenido a FitCoach Pro.';
                break;
            case 'newsletterForm':
                successMessage = '¡Gracias por suscribirte a nuestra newsletter!';
                break;
        }
        
        // Create and show toast notification
        showToast(successMessage, 'success');
        
        // Reset form
        e.target.reset();
    }
    
    // Toast notifications
    window.showToast = function(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas ${getToastIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="toast-close"><i class="fas fa-times"></i></button>
        `;
        
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => {
            toast.classList.add('active');
        }, 100);
        
        // Auto hide after 5 seconds
        const hideTimeout = setTimeout(() => {
            hideToast(toast);
        }, 5000);
        
        // Close button
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(hideTimeout);
            hideToast(toast);
        });
        
        function hideToast(toast) {
            toast.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }
        
        function getToastIcon(type) {
            switch (type) {
                case 'success':
                    return 'fa-check-circle';
                case 'error':
                    return 'fa-exclamation-circle';
                case 'warning':
                    return 'fa-exclamation-triangle';
                default:
                    return 'fa-info-circle';
            }
        }
    };
}

// Back to top button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });
    
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}