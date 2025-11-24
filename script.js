// Global Selectors
const menuBtn = document.querySelector('#menu-btn');
const mobileNav = document.querySelector('#mobile-nav');
const cartBtn = document.querySelector('#cart-btn');
const cartModal = document.querySelector('#cart-modal');
const closeBtn = document.querySelector('.close-btn');
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
const cartItemsContainer = document.querySelector('#cart-items');
const cartTotalElement = document.querySelector('#cart-total-price');

// --- 1. MOBILE NAVIGATION TOGGLE ---
menuBtn.onclick = () => {
    mobileNav.classList.toggle('active');
    menuBtn.classList.toggle('fa-times'); // Change icon to 'X' when open
};

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.onclick = () => {
        mobileNav.classList.remove('active');
        menuBtn.classList.remove('fa-times');
    };
});


// --- 2. SHOPPING CART FUNCTIONALITY ---

let cart = [];
// --- Products Data for Soft Heisei Retro + Cute theme ---
const productsData = [
    { id: 1, name: "Dreamy Cloud Notebook ☁️", price: 14.00 },
    { id: 2, name: "Fluffy Cloud Eraser Set! ✨", price: 6.50 },
    { id: 3, name: "Magic Pastel Gel Pen Set 🌈", price: 11.00 },
];

// Open Cart Modal
cartBtn.onclick = () => {
    cartModal.style.display = 'block';
    updateCartDisplay();
};

// Close Cart Modal (X button)
closeBtn.onclick = () => {
    cartModal.style.display = 'none';
};

// Close Cart Modal (Click outside)
window.onclick = (event) => {
    if (event.target == cartModal) {
        cartModal.style.display = 'none';
    }
};

// Function to update the cart in the modal
function updateCartDisplay() {
    cartItemsContainer.innerHTML = ''; // Clear current items
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Awww... your basket is still empty, let\'s fill it with cute goodies!</p>';
        cartTotalElement.textContent = '0.00';
        return;
    }

    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        cartItemsContainer.appendChild(itemElement);
        totalPrice += item.price * item.quantity;
    });

    cartTotalElement.textContent = totalPrice.toFixed(2);
}

// Add to Cart Logic
addToCartBtns.forEach(button => {
    button.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const product = productsData.find(p => p.id === productId);

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        // --- Cute alert message ---
        alert(`Yay! ${product.name} has been added to your basket! 💖`); 
        updateCartDisplay(); // Update display when item is added
    });
});


// --- 3. SCROLL ANIMATION (Fade-In Effect for Product Cards) ---

// Function to check if an element is in the viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function handleScrollAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in'); // Targets product cards
    fadeElements.forEach(el => {
        if (isElementInViewport(el)) {
            el.classList.add('visible');
        }
    });
}

// Add event listeners for scroll and load
window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);

// Initial call to check for visible elements on page load
handleScrollAnimation();