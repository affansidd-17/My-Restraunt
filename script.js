// Sample restaurant data
const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.5,
        deliveryTime: "30-35 mins",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 1, name: "Margherita Pizza", price: 12.99 },
            { id: 2, name: "Pepperoni Pizza", price: 15.99 },
            { id: 3, name: "Vegetarian Pizza", price: 13.99 }
        ]
    },
    {
        id: 2,
        name: "Burger Joint",
        cuisine: "American",
        rating: 4.2,
        deliveryTime: "25-30 mins",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 4, name: "Classic Burger", price: 9.99 },
            { id: 5, name: "Cheese Burger", price: 11.99 },
            { id: 6, name: "Bacon Burger", price: 13.99 }
        ]
    },
    {
        id: 3,
        name: "Spice Garden",
        cuisine: "Indian",
        rating: 4.7,
        deliveryTime: "35-40 mins",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 7, name: "Butter Chicken", price: 14.99 },
            { id: 8, name: "Paneer Tikka", price: 12.99 },
            { id: 9, name: "Biryani", price: 13.99 }
        ]
    },
    {
        id: 4,
        name: "Dragon Wok",
        cuisine: "Chinese",
        rating: 4.3,
        deliveryTime: "20-25 mins",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 10, name: "Kung Pao Chicken", price: 11.99 },
            { id: 11, name: "Sweet and Sour Pork", price: 12.99 },
            { id: 12, name: "Vegetable Fried Rice", price: 9.99 }
        ]
    },
    {
        id: 5,
        name: "Mediterranean Delight",
        cuisine: "Mediterranean",
        rating: 4.6,
        deliveryTime: "28-33 mins",
        image: "https://images.unsplash.com/photo-1544124499-58912cbddaad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 13, name: "Greek Salad", price: 10.99 },
            { id: 14, name: "Falafel Wrap", price: 8.99 },
            { id: 15, name: "Hummus Platter", price: 11.99 }
        ]
    },
    {
        id: 6,
        name: "Sushi Master",
        cuisine: "Japanese",
        rating: 4.4,
        deliveryTime: "40-45 mins",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 16, name: "California Roll", price: 16.99 },
            { id: 17, name: "Salmon Sashimi", price: 18.99 },
            { id: 18, name: "Tempura Udon", price: 14.99 }
        ]
    }
];

let cart = [];
let cartCount = 0;

// DOM elements
const restaurantList = document.getElementById('restaurant-list');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeBtn = document.querySelector('.close');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const foodSearch = document.getElementById('food-search');
const searchBtn = document.getElementById('search-btn');

// Initialize the app
function init() {
    displayRestaurants(restaurants);
    setupEventListeners();
    addScrollAnimations();
}

function setupEventListeners() {
    cartBtn.addEventListener('click', openCart);
    closeBtn.addEventListener('click', closeCart);
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCart();
        }
    });
    checkoutBtn.addEventListener('click', checkout);
    searchBtn.addEventListener('click', searchRestaurants);
    foodSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchRestaurants();
        }
    });

    // Add loading animation to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 150);
        });
    });
}

function displayRestaurants(restaurantArray) {
    restaurantList.innerHTML = '';
    restaurantArray.forEach((restaurant, index) => {
        const restaurantCard = createRestaurantCard(restaurant);
        restaurantCard.classList.add(index % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
        restaurantCard.style.animationDelay = `${index * 0.1}s`;
        restaurantList.appendChild(restaurantCard);
    });
}

function createRestaurantCard(restaurant) {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}" loading="lazy">
        <div class="restaurant-info">
            <h4>${restaurant.name}</h4>
            <p>${restaurant.cuisine}</p>
            <div class="rating">
                <span>⭐ ${restaurant.rating}</span>
            </div>
            <div class="delivery-info">
                <span>${restaurant.deliveryTime}</span>
                <button class="add-to-cart-btn btn btn-success" data-id="${restaurant.id}">Add to Cart</button>
            </div>
        </div>
    `;

    const addToCartBtn = card.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(restaurant);
        showNotification(`${restaurant.name} added to cart!`, 'success');
    });

    card.addEventListener('click', () => showMenu(restaurant));

    return card;
}

function addToCart(restaurant) {
    // For simplicity, add the first menu item
    const item = restaurant.menu[0];
    const existingItem = cart.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1, restaurant: restaurant.name });
    }

    cartCount++;
    updateCartButton();
    updateCartDisplay();
    animateCartButton();
}

function updateCartButton() {
    cartBtn.textContent = `Cart (${cartCount})`;
}

function animateCartButton() {
    cartBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 200);
}

function openCart() {
    updateCartDisplay();
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateCartDisplay() {
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 40px 0;">Your cart is empty</p>';
        return;
    }

    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div>
                <h5>${item.name}</h5>
                <p>${item.restaurant}</p>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <div>
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
                <button class="remove-btn" data-id="${item.id}">Remove</button>
            </div>
        `;

        const removeBtn = itemElement.querySelector('.remove-btn');
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        cartItems.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    cartTotal.textContent = total.toFixed(2);
}

function removeFromCart(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex > -1) {
        cartCount -= cart[itemIndex].quantity;
        cart.splice(itemIndex, 1);
        updateCartButton();
        updateCartDisplay();
        showNotification('Item removed from cart', 'warning');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    showNotification('Order placed successfully! 🎉', 'success');
    cart = [];
    cartCount = 0;
    updateCartButton();
    updateCartDisplay();
    closeCart();
}

function searchRestaurants() {
    const query = foodSearch.value.toLowerCase().trim();
    if (!query) {
        displayRestaurants(restaurants);
        return;
    }

    const filteredRestaurants = restaurants.filter(restaurant =>
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.cuisine.toLowerCase().includes(query) ||
        restaurant.menu.some(item => item.name.toLowerCase().includes(query))
    );

    displayRestaurants(filteredRestaurants);

    if (filteredRestaurants.length === 0) {
        restaurantList.innerHTML = '<p style="text-align: center; color: #666; padding: 40px 0; font-size: 18px;">No restaurants found matching your search.</p>';
    }
}

function showMenu(restaurant) {
    // In a real app, this would navigate to a menu page
    const menuItems = restaurant.menu.map(item => `${item.name} - $${item.price}`).join('\n');
    showNotification(`Menu for ${restaurant.name}:\n${menuItems}`, 'info', 5000);
}

function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);

    // Auto remove
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.category-item, .restaurant-card').forEach(item => {
        observer.observe(item);
    });
}

// Add notification styles dynamically
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification-success {
        background: linear-gradient(135deg, #2ed573, #1e90ff);
    }

    .notification-error {
        background: linear-gradient(135deg, #ff3838, #ff6b6b);
    }

    .notification-warning {
        background: linear-gradient(135deg, #ffa502, #ff6b35);
    }

    .notification-info {
        background: linear-gradient(135deg, #3742fa, #2f3542);
    }

    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);