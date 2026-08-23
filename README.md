# FoodieHub - Multi-Page Food Delivery Website

A comprehensive, high-level food delivery website with multiple linked pages, built with advanced HTML, CSS, and JavaScript.

## 🌐 **Website Structure**

### **Pages**
- **`main.html`** - Homepage with hero section, categories, and featured restaurants
- **`restaurants.html`** - Complete restaurant directory with filtering and search
- **`about.html`** - Company information, team, and mission
- **`contact.html`** - Contact form, FAQ, and support options

### **Shared Components**
- **Navigation Header** - Consistent navigation across all pages
- **Footer** - Links, social media, and company information
- **Cart Modal** - Persistent shopping cart functionality
- **Responsive Design** - Mobile-first approach on all pages

## ✨ **Features by Page**

### **Homepage (main.html)**
- Hero section with search functionality
- Food categories with hover animations
- Featured restaurants grid
- Quick access to cart and login

### **Restaurants Page (restaurants.html)**
- Complete restaurant directory (8 restaurants)
- Advanced filtering by cuisine type
- Sorting options (rating, delivery time, name)
- Detailed restaurant menus in modal
- Search functionality
- Cart integration

### **About Page (about.html)**
- Company story and statistics
- Mission, vision, and values
- Team member profiles
- Animated counters for metrics
- Call-to-action sections

### **Contact Page (contact.html)**
- Contact information and methods
- Interactive contact form
- FAQ accordion
- Support options
- Map placeholder

## 🎨 **Design Features**

### **High-Level CSS**
- **CSS Custom Properties** for theming
- **Advanced Animations** with keyframes
- **Glassmorphism Effects** on modals
- **Responsive Grid Systems**
- **Professional Typography** (Google Fonts)
- **Multi-layered Shadows** and depth

### **Interactive Elements**
- **Scroll Animations** using Intersection Observer
- **Hover Effects** with transforms
- **Loading States** on buttons
- **Modal Windows** for cart and menus
- **Form Validation** and feedback
- **Notification System** with animations

## 🚀 **How to Navigate**

1. **Start** at `main.html` for the homepage experience
2. **Browse Restaurants** via the navigation or "Browse Restaurants" button
3. **Filter & Search** on the restaurants page
4. **Learn About Us** on the about page
5. **Get Support** through the contact page
6. **Add to Cart** from any restaurant menu
7. **Checkout** through the cart modal

## 📁 **File Structure**

```
foodiehub/
├── main.html           # Homepage
├── restaurants.html    # Restaurant directory
├── about.html          # About us page
├── contact.html        # Contact page
├── styles.css          # Shared CSS styles
├── script.js           # Homepage JavaScript
├── restaurants.js      # Restaurants page JavaScript
├── about.js            # About page JavaScript
└── contact.js          # Contact page JavaScript
```

## 🛠️ **Technologies Used**

### **Frontend Technologies**
- **HTML5** - Semantic markup and accessibility
- **CSS3** - Advanced styling with modern features
- **Vanilla JavaScript** - Interactive functionality
- **Google Fonts** - Professional typography

### **Advanced CSS Features**
- CSS Grid and Flexbox layouts
- CSS Custom Properties (variables)
- Keyframe animations and transitions
- Backdrop-filter for glassmorphism
- Intersection Observer API
- Responsive design with media queries

### **JavaScript Features**
- ES6+ modern syntax
- DOM manipulation
- Event handling
- Local storage simulation
- Form validation
- Animation triggers

## 📱 **Responsive Design**

- **Mobile**: < 768px - Single column layouts
- **Tablet**: 768px - 1024px - Two column grids
- **Desktop**: > 1024px - Multi-column layouts
- **Large Desktop**: > 1200px - Maximum width containers

## 🎯 **Key Interactions**

- **Navigation**: Smooth page transitions
- **Cart**: Persistent across page navigation
- **Search**: Real-time filtering
- **Menus**: Modal restaurant menus
- **Forms**: Validation and feedback
- **Animations**: Scroll-triggered reveals

## 🔮 **Production Ready Features**

- **SEO Friendly** - Semantic HTML structure
- **Accessibility** - Proper ARIA labels and keyboard navigation
- **Performance** - Optimized images and lazy loading
- **Cross-browser** - Modern browser compatibility
- **Mobile First** - Responsive design approach

---

# 🖥️ **Backend API**

A comprehensive REST API for the FoodieHub food delivery application built with Flask.

## **Backend Features**

### **Authentication System**
- User registration and login
- Secure password hashing with bcrypt
- Session-based authentication
- Profile management

### **Restaurant Management**
- Restaurant listings with filtering
- Menu item management
- Search functionality
- Cuisine and category filtering

### **Cart & Orders**
- Shopping cart functionality
- Order placement and tracking
- Order history and status updates
- Delivery address management

### **API Endpoints**
- **Authentication**: `/api/auth/*`
- **Restaurants**: `/api/restaurants/*`
- **Cart**: `/api/cart/*`
- **Orders**: `/api/orders/*`
- **Users**: `/api/users/*`

## **Backend Tech Stack**

- **Flask** - Python web framework
- **SQLAlchemy** - Database ORM
- **SQLite** - Database (development)
- **Flask-Bcrypt** - Password hashing
- **Flask-CORS** - Cross-origin support
- **Flask-Session** - Session management

## **Backend Setup**

### **Prerequisites**
- Python 3.8+
- pip package manager

### **Installation**
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env .env.local
# Edit .env.local with your configuration

# Run the backend
python app.py
```

**API will be available at**: `http://localhost:5000`

## **Database Models**

- **User** - User accounts and authentication
- **Address** - Delivery addresses
- **Restaurant** - Restaurant information
- **MenuItem** - Individual menu items
- **CartItem** - Shopping cart items
- **Order** - Order information
- **OrderItem** - Items within orders

## **Sample API Calls**

### **Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "password": "securepass123"
  }'
```

### **Get Restaurants**
```bash
curl -X GET "http://localhost:5000/api/restaurants?cuisine=Italian"
```

### **Add to Cart**
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -d '{
    "menu_item_id": 1,
    "quantity": 2
  }'
```

---

# 📁 **Complete Project Structure**

```
foodiehub/
├── 📄 main.html           # Homepage
├── 📄 restaurants.html    # Restaurant directory
├── 📄 about.html          # About us page
├── 📄 contact.html        # Contact page
├── 📄 login.html          # Login/Signup page
├── 🎨 styles.css          # Shared CSS styles
├── 📜 script.js           # Homepage JavaScript
├── 📜 restaurants.js      # Restaurants page JavaScript
├── 📜 about.js            # About page JavaScript
├── 📜 contact.js          # Contact page JavaScript
├── 📜 login.js            # Login page JavaScript
├── 🐍 app.py              # Flask backend application
├── 🗄️ models.py           # Database models
├── ⚙️ config.py           # Configuration settings
├── 📦 requirements.txt    # Python dependencies
├── 🔧 routes/             # API route handlers
│   ├── 📜 auth.py         # Authentication routes
│   ├── 📜 restaurants.py  # Restaurant routes
│   ├── 📜 cart.py         # Cart management routes
│   ├── 📜 orders.py       # Order processing routes
│   └── 📜 users.py        # User management routes
├── 📄 README.md           # This file
└── 🔐 .env               # Environment variables
```

---

**Built with ❤️ for a complete full-stack food delivery experience**