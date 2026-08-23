// Sample restaurant data with more details
const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.5,
        deliveryTime: "30-35 mins",
        deliveryFee: 2.99,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 1, name: "Margherita Pizza", price: 12.99, description: "Fresh mozzarella, tomato sauce, basil" },
            { id: 2, name: "Pepperoni Pizza", price: 15.99, description: "Pepperoni, mozzarella, tomato sauce" },
            { id: 3, name: "Vegetarian Pizza", price: 13.99, description: "Bell peppers, mushrooms, olives, onions" }
        ]
    },
    {
        id: 2,
        name: "Burger Joint",
        cuisine: "American",
        rating: 4.2,
        deliveryTime: "25-30 mins",
        deliveryFee: 1.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 4, name: "Classic Burger", price: 9.99, description: "Beef patty, lettuce, tomato, onion" },
            { id: 5, name: "Cheese Burger", price: 11.99, description: "Beef patty, cheddar cheese, lettuce, tomato" },
            { id: 6, name: "Bacon Burger", price: 13.99, description: "Beef patty, bacon, cheese, special sauce" }
        ]
    },
    {
        id: 3,
        name: "Spice Garden",
        cuisine: "Indian",
        rating: 4.7,
        deliveryTime: "35-40 mins",
        deliveryFee: 3.49,
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 7, name: "Butter Chicken", price: 14.99, description: "Creamy tomato curry with tender chicken" },
            { id: 8, name: "Paneer Tikka", price: 12.99, description: "Marinated paneer grilled to perfection" },
            { id: 9, name: "Biryani", price: 13.99, description: "Fragrant basmati rice with spices and meat" }
        ]
    },
    {
        id: 4,
        name: "Dragon Wok",
        cuisine: "Chinese",
        rating: 4.3,
        deliveryTime: "20-25 mins",
        deliveryFee: 2.49,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 10, name: "Kung Pao Chicken", price: 11.99, description: "Spicy chicken with peanuts and vegetables" },
            { id: 11, name: "Sweet and Sour Pork", price: 12.99, description: "Crispy pork in sweet and sour sauce" },
            { id: 12, name: "Vegetable Fried Rice", price: 9.99, description: "Mixed vegetables with seasoned rice" }
        ]
    },
    {
        id: 5,
        name: "Mediterranean Delight",
        cuisine: "Mediterranean",
        rating: 4.6,
        deliveryTime: "28-33 mins",
        deliveryFee: 2.99,
        image: "https://images.unsplash.com/photo-1544124499-58912cbddaad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 13, name: "Greek Salad", price: 10.99, description: "Feta cheese, olives, tomatoes, cucumber" },
            { id: 14, name: "Falafel Wrap", price: 8.99, description: "Crispy falafel in pita with tahini" },
            { id: 15, name: "Hummus Platter", price: 11.99, description: "Creamy hummus with pita and vegetables" }
        ]
    },
    {
        id: 6,
        name: "Sushi Master",
        cuisine: "Japanese",
        rating: 4.4,
        deliveryTime: "40-45 mins",
        deliveryFee: 4.99,
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 16, name: "California Roll", price: 16.99, description: "Crab, avocado, cucumber, sesame" },
            { id: 17, name: "Salmon Sashimi", price: 18.99, description: "Fresh salmon slices with wasabi" },
            { id: 18, name: "Tempura Udon", price: 14.99, description: "Thick noodles in broth with tempura" }
        ]
    },
    {
        id: 7,
        name: "Taco Fiesta",
        cuisine: "Mexican",
        rating: 4.1,
        deliveryTime: "25-30 mins",
        deliveryFee: 1.99,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 19, name: "Beef Tacos", price: 9.99, description: "Three soft tacos with seasoned beef" },
            { id: 20, name: "Chicken Quesadilla", price: 11.99, description: "Grilled chicken, cheese, peppers" },
            { id: 21, name: "Nachos Supreme", price: 13.99, description: "Tortilla chips with all toppings" }
        ]
    },
    {
        id: 8,
        name: "Pasta Corner",
        cuisine: "Italian",
        rating: 4.3,
        deliveryTime: "35-40 mins",
        deliveryFee: 2.49,
        image: "https://images.unsplash.com/photo-1551892376-c73a4c9d5e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        menu: [
            { id: 22, name: "Carbonara", price: 13.99, description: "Creamy sauce with pancetta and parmesan" },
            { id: 23, name: "Pesto Pasta", price: 12.99, description: "Basil pesto with cherry tomatoes" },
            { id: 24, name: "Lasagna", price: 15.99, description: "Layered pasta with meat sauce and cheese" }
        ]
    }
];

let cart = [];
let cartCount = 0;
let currentFilter = 'all';
let currentSort = 'rating';

// DOM elements
const restaurantList = document.getElementById('restaurant-list');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeBtn = document.querySelector('.close');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const restaurantSearch = document.getElementById('restaurant-search');
const searchBtn = document.getElementById('search-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-select');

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
    restaurantSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchRestaurants();
        }
    });

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterAndSortRestaurants();
        });
    });

    // Sort select
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        filterAndSortRestaurants();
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
                <span>$${restaurant.deliveryFee} delivery</span>
            </div>
            <button class="view-menu-btn btn btn-secondary" data-id="${restaurant.id}">View Menu</button>
        </div>
    `;

    const viewMenuBtn = card.querySelector('.view-menu-btn');
    viewMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showMenu(restaurant);
    });

    card.addEventListener('click', () => showMenu(restaurant));

    return card;
}

function filterAndSortRestaurants() {
    let filtered = restaurants;

    // Apply filter
    if (currentFilter !== 'all') {
        filtered = restaurants.filter(restaurant =>
            restaurant.cuisine.toLowerCase() === currentFilter
        );
    }

    // Apply search
    const searchQuery = restaurantSearch.value.toLowerCase().trim();
    if (searchQuery) {
        filtered = filtered.filter(restaurant =>
            restaurant.name.toLowerCase().includes(searchQuery) ||
            restaurant.cuisine.toLowerCase().includes(searchQuery)
        );
    }

    // Apply sort
    filtered.sort((a, b) => {
        switch (currentSort) {
            case 'rating':
                return b.rating - a.rating;
            case 'delivery':
                const aTime = parseInt(a.deliveryTime.split('-')[0]);
                const bTime = parseInt(b.deliveryTime.split('-')[0]);
                return aTime - bTime;
            case 'name':
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });

    displayRestaurants(filtered);

    if (filtered.length === 0) {
        restaurantList.innerHTML = '<p style="text-align: center; color: #666; padding: 40px 0; font-size: 18px;">No restaurants found matching your criteria.</p>';
    }
}

function searchRestaurants() {
    filterAndSortRestaurants();
}

function showMenu(restaurant) {
    // Create menu modal
    const menuModal = document.createElement('div');
    menuModal.className = 'modal';
    menuModal.innerHTML = `
        <div class="modal-content menu-modal">
            <div class="modal-header">
                <h3>${restaurant.name} Menu</h3>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="restaurant-header">
                    <img src="${restaurant.image}" alt="${restaurant.name}">
                    <div class="restaurant-details">
                        <h4>${restaurant.name}</h4>
                        <p>${restaurant.cuisine} • ⭐ ${restaurant.rating} • ${restaurant.deliveryTime}</p>
                        <p>Delivery Fee: $${restaurant.deliveryFee}</p>
                    </div>
                </div>
                <div class="menu-items">
                    ${restaurant.menu.map(item => `
                        <div class="menu-item">
                            <div class="item-info">
                                <h5>${item.name}</h5>
                                <p>${item.description}</p>
                                <span class="price">$${item.price}</span>
                            </div>
                            <button class="add-to-cart-btn btn btn-success" data-item-id="${item.id}" data-restaurant="${restaurant.name}">Add</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(menuModal);
    menuModal.style.display = 'block';

    // Add event listeners
    const closeBtn = menuModal.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        menuModal.remove();
    });

    menuModal.addEventListener('click', (e) => {
        if (e.target === menuModal) {
            menuModal.remove();
        }
    });

    // Add to cart buttons
    menuModal.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.itemId);
            const restaurantName = e.target.dataset.restaurant;
            const item = restaurant.menu.find(i => i.id === itemId);
            addToCart(item, restaurantName);
            showNotification(`${item.name} added to cart!`, 'success');
        });
    });
}

function addToCart(item, restaurantName) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1, restaurant: restaurantName });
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
    document.querySelectorAll('.restaurant-card').forEach(item => {
        observer.observe(item);
    });
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);