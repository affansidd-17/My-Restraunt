from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt

# Initialize extensions (will be configured in app.py)
db = SQLAlchemy()
bcrypt = Bcrypt()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(50), nullable=False)
    last_name = db.Column(db.String(50), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    addresses = db.relationship('Address', backref='user', lazy=True)
    orders = db.relationship('Order', backref='user', lazy=True)
    cart_items = db.relationship('CartItem', backref='user', lazy=True)

    def set_password(self, password):
        from flask import current_app
        bcrypt = current_app.extensions['bcrypt']
        self.password_hash = bcrypt.generate_password_hash(password).decode('utf-8')

    def check_password(self, password):
        from flask import current_app
        bcrypt = current_app.extensions['bcrypt']
        return bcrypt.check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            'id': self.id,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'email': self.email,
            'phone': self.phone,
            'created_at': self.created_at.isoformat(),
            'addresses': [addr.to_dict() for addr in self.addresses]
        }

class Address(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    street = db.Column(db.String(200), nullable=False)
    city = db.Column(db.String(100), nullable=False)
    state = db.Column(db.String(100), nullable=False)
    zip_code = db.Column(db.String(20), nullable=False)
    is_default = db.Column(db.Boolean, default=False)
    label = db.Column(db.String(50), default='Home')  # Home, Work, etc.

    def to_dict(self):
        return {
            'id': self.id,
            'street': self.street,
            'city': self.city,
            'state': self.state,
            'zip_code': self.zip_code,
            'is_default': self.is_default,
            'label': self.label
        }

class Restaurant(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    image_url = db.Column(db.String(500))
    rating = db.Column(db.Float, default=0.0)
    delivery_time = db.Column(db.String(50), default='30-45 mins')
    delivery_fee = db.Column(db.Float, default=2.99)
    minimum_order = db.Column(db.Float, default=10.00)
    cuisine_type = db.Column(db.String(50))
    is_open = db.Column(db.Boolean, default=True)
    address = db.Column(db.String(200))
    phone = db.Column(db.String(20))

    # Relationships
    menu_items = db.relationship('MenuItem', backref='restaurant', lazy=True)
    orders = db.relationship('Order', backref='restaurant', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'image_url': self.image_url,
            'rating': self.rating,
            'delivery_time': self.delivery_time,
            'delivery_fee': self.delivery_fee,
            'minimum_order': self.minimum_order,
            'cuisine_type': self.cuisine_type,
            'is_open': self.is_open,
            'address': self.address,
            'phone': self.phone,
            'menu_items': [item.to_dict() for item in self.menu_items]
        }

class MenuItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    restaurant_id = db.Column(db.Integer, db.ForeignKey('restaurant.id'), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Float, nullable=False)
    image_url = db.Column(db.String(500))
    category = db.Column(db.String(50), default='Main Course')
    is_available = db.Column(db.Boolean, default=True)
    is_vegetarian = db.Column(db.Boolean, default=False)
    is_vegan = db.Column(db.Boolean, default=False)
    is_gluten_free = db.Column(db.Boolean, default=False)
    spicy_level = db.Column(db.Integer, default=0)  # 0-3 scale

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'price': self.price,
            'image_url': self.image_url,
            'category': self.category,
            'is_available': self.is_available,
            'is_vegetarian': self.is_vegetarian,
            'is_vegan': self.is_vegan,
            'is_gluten_free': self.is_gluten_free,
            'spicy_level': self.spicy_level
        }

class CartItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    menu_item_id = db.Column(db.Integer, db.ForeignKey('menu_item.id'), nullable=False)
    quantity = db.Column(db.Integer, default=1)
    special_instructions = db.Column(db.Text)
    added_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    menu_item = db.relationship('MenuItem', backref='cart_items')

    def to_dict(self):
        return {
            'id': self.id,
            'menu_item': self.menu_item.to_dict(),
            'quantity': self.quantity,
            'special_instructions': self.special_instructions,
            'added_at': self.added_at.isoformat(),
            'subtotal': self.menu_item.price * self.quantity
        }

class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    restaurant_id = db.Column(db.Integer, db.ForeignKey('restaurant.id'), nullable=False)
    order_number = db.Column(db.String(20), unique=True, nullable=False)
    status = db.Column(db.String(20), default='pending')  # pending, confirmed, preparing, ready, delivered, cancelled
    total_amount = db.Column(db.Float, nullable=False)
    delivery_fee = db.Column(db.Float, default=2.99)
    tax_amount = db.Column(db.Float, default=0.00)
    delivery_address_id = db.Column(db.Integer, db.ForeignKey('address.id'))
    special_instructions = db.Column(db.Text)
    estimated_delivery_time = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    order_items = db.relationship('OrderItem', backref='order', lazy=True)
    delivery_address = db.relationship('Address', backref='orders')

    def to_dict(self):
        return {
            'id': self.id,
            'order_number': self.order_number,
            'status': self.status,
            'total_amount': self.total_amount,
            'delivery_fee': self.delivery_fee,
            'tax_amount': self.tax_amount,
            'special_instructions': self.special_instructions,
            'estimated_delivery_time': self.estimated_delivery_time.isoformat() if self.estimated_delivery_time else None,
            'created_at': self.created_at.isoformat(),
            'restaurant': self.restaurant.to_dict() if self.restaurant else None,
            'delivery_address': self.delivery_address.to_dict() if self.delivery_address else None,
            'order_items': [item.to_dict() for item in self.order_items]
        }

class OrderItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey('order.id'), nullable=False)
    menu_item_id = db.Column(db.Integer, db.ForeignKey('menu_item.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    unit_price = db.Column(db.Float, nullable=False)
    special_instructions = db.Column(db.Text)

    # Relationships
    menu_item = db.relationship('MenuItem', backref='order_items')

    def to_dict(self):
        return {
            'id': self.id,
            'menu_item': self.menu_item.to_dict(),
            'quantity': self.quantity,
            'unit_price': self.unit_price,
            'special_instructions': self.special_instructions,
            'subtotal': self.unit_price * self.quantity
        }

def seed_database():
    """Seed the database with initial data"""
    if Restaurant.query.count() == 0:
        # Create sample restaurants
        restaurants_data = [
            {
                'name': 'Pizza Palace',
                'description': 'Authentic Italian pizzas made with fresh ingredients',
                'image_url': '/static/images/restaurants/pizza-palace.jpg',
                'rating': 4.5,
                'delivery_time': '25-35 mins',
                'delivery_fee': 2.99,
                'minimum_order': 15.00,
                'cuisine_type': 'Italian',
                'address': '123 Main St, City, State 12345',
                'phone': '(555) 123-4567'
            },
            {
                'name': 'Burger Barn',
                'description': 'Juicy burgers and crispy fries',
                'image_url': '/static/images/restaurants/burger-barn.jpg',
                'rating': 4.2,
                'delivery_time': '20-30 mins',
                'delivery_fee': 1.99,
                'minimum_order': 10.00,
                'cuisine_type': 'American',
                'address': '456 Oak Ave, City, State 12345',
                'phone': '(555) 234-5678'
            },
            {
                'name': 'Sushi Spot',
                'description': 'Fresh sushi and Japanese cuisine',
                'image_url': '/static/images/restaurants/sushi-spot.jpg',
                'rating': 4.7,
                'delivery_time': '30-45 mins',
                'delivery_fee': 3.99,
                'minimum_order': 20.00,
                'cuisine_type': 'Japanese',
                'address': '789 Pine St, City, State 12345',
                'phone': '(555) 345-6789'
            }
        ]

        for restaurant_data in restaurants_data:
            restaurant = Restaurant(**restaurant_data)
            db.session.add(restaurant)

        db.session.commit()

        # Add menu items for each restaurant
        pizza_palace = Restaurant.query.filter_by(name='Pizza Palace').first()
        burger_barn = Restaurant.query.filter_by(name='Burger Barn').first()
        sushi_spot = Restaurant.query.filter_by(name='Sushi Spot').first()

        # Pizza Palace menu
        pizza_items = [
            {'name': 'Margherita Pizza', 'description': 'Fresh mozzarella, tomato sauce, basil', 'price': 12.99, 'category': 'Pizza', 'is_vegetarian': True},
            {'name': 'Pepperoni Pizza', 'description': 'Pepperoni, mozzarella, tomato sauce', 'price': 14.99, 'category': 'Pizza'},
            {'name': 'Supreme Pizza', 'description': 'Pepperoni, sausage, bell peppers, onions, mushrooms', 'price': 16.99, 'category': 'Pizza'},
            {'name': 'Caesar Salad', 'description': 'Romaine lettuce, parmesan, croutons, caesar dressing', 'price': 8.99, 'category': 'Salads', 'is_vegetarian': True},
            {'name': 'Garlic Bread', 'description': 'Fresh baked bread with garlic butter', 'price': 4.99, 'category': 'Sides', 'is_vegetarian': True}
        ]

        for item in pizza_items:
            menu_item = MenuItem(restaurant_id=pizza_palace.id, **item)
            db.session.add(menu_item)

        # Burger Barn menu
        burger_items = [
            {'name': 'Classic Cheeseburger', 'description': 'Beef patty, cheese, lettuce, tomato, onion', 'price': 9.99, 'category': 'Burgers'},
            {'name': 'Bacon Burger', 'description': 'Beef patty, bacon, cheese, lettuce, tomato', 'price': 11.99, 'category': 'Burgers'},
            {'name': 'Veggie Burger', 'description': 'Plant-based patty, cheese, lettuce, tomato, onion', 'price': 10.99, 'category': 'Burgers', 'is_vegetarian': True, 'is_vegan': False},
            {'name': 'French Fries', 'description': 'Crispy golden fries', 'price': 3.99, 'category': 'Sides', 'is_vegetarian': True, 'is_vegan': True},
            {'name': 'Onion Rings', 'description': 'Beer-battered onion rings', 'price': 5.99, 'category': 'Sides', 'is_vegetarian': True}
        ]

        for item in burger_items:
            menu_item = MenuItem(restaurant_id=burger_barn.id, **item)
            db.session.add(menu_item)

        # Sushi Spot menu
        sushi_items = [
            {'name': 'California Roll', 'description': 'Crab, avocado, cucumber, sesame seeds', 'price': 8.99, 'category': 'Rolls'},
            {'name': 'Spicy Tuna Roll', 'description': 'Tuna, spicy mayo, cucumber, sesame seeds', 'price': 10.99, 'category': 'Rolls', 'spicy_level': 2},
            {'name': 'Salmon Nigiri', 'description': 'Fresh salmon over seasoned rice', 'price': 6.99, 'category': 'Nigiri'},
            {'name': 'Miso Soup', 'description': 'Traditional Japanese soup with tofu and seaweed', 'price': 3.99, 'category': 'Soups', 'is_vegetarian': True},
            {'name': 'Edamame', 'description': 'Steamed soybeans with sea salt', 'price': 4.99, 'category': 'Appetizers', 'is_vegetarian': True, 'is_vegan': True}
        ]

        for item in sushi_items:
            menu_item = MenuItem(restaurant_id=sushi_spot.id, **item)
            db.session.add(menu_item)

        db.session.commit()
        print("Database seeded with initial data!")