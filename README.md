# Nykaa Clone - Client-Side E-Commerce Project

A beginner-friendly e-commerce clone of Nykaa built with **HTML, CSS, and JavaScript only** (no backend required). Perfect for 1st-year B.Tech students.

## Features

- **User Authentication**: Register, Login, Logout (using localStorage)
- **Product Catalog**: Browse beauty products with categories
- **Search & Filter**: Search products and filter by category
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout**: Place orders with delivery details
- **Responsive Design**: Works on desktop and mobile

## Project Structure

```
NykaaClone/
├── index.html          # Home page
├── login.html          # Login page
├── register.html       # Registration page
├── products.html       # Product listing
├── cart.html           # Shopping cart
├── checkout.html       # Order checkout
├── css/
│   └── style.css       # Styling
├── js/
│   └── script.js       # JavaScript functionality
├── images/             # Product images folder
└── database/           # SQL file (not needed for client-side version)
```

## Setup Instructions (Client-Side Version)

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge)
- No server or database required!

### How to Run

1. **Download/Clone the project** to your computer

2. **Open the project folder** in your file explorer

3. **Double-click `index.html`** to open it in your browser

That's it! The application will run entirely in your browser using localStorage for data persistence.

## Test Credentials

You can use these pre-configured test accounts:

- **Email**: `admin@nykaa.com`
- **Password**: `password123`

OR

- **Email**: `test@nykaa.com`
- **Password**: `password123`

You can also create your own account using the Register page.

## How to Use

### 1. Browse Products
- Open `index.html` to see featured products
- Click "Products" to view all products
- Use category filters to browse by Makeup, Skincare, Hair Care, or Fragrance
- Use the search bar to find specific products

### 2. Register/Login
- Click "Register" to create a new account
- Click "Login" to sign in with existing credentials
- Data is stored in your browser's localStorage

### 3. Add to Cart
- Click "Add to Cart" on any product
- View cart by clicking "Cart" in the navigation
- Update quantities or remove items from cart

### 4. Checkout
- Click "Proceed to Checkout" from cart page
- Fill in delivery details
- Click "Place Order" to complete the purchase
- Orders are saved to localStorage

### 5. Logout
- Click "Logout" in the navigation when logged in

## Technical Details

### Data Storage
- **Users**: Stored in localStorage as JSON
- **Cart**: Stored in localStorage as JSON
- **Orders**: Stored in localStorage as JSON
- **Products**: Hardcoded in JavaScript (can be modified)

### Browser Compatibility
- Modern browsers with localStorage support
- Chrome, Firefox, Safari, Edge (latest versions)

### Limitations
- Data is stored locally in the browser
- Clearing browser data will reset the application
- No real payment processing
- No server-side validation

## Sample Products

The project includes 10 sample beauty products:
- Lakme Matte Lipstick (₹450)
- Neutrogena Face Wash (₹350)
- Maybelline Foundation (₹550)
- Lotus Sunscreen (₹400)
- Fogg Perfume (₹300)
- Dove Shampoo (₹280)
- Lakme Kajal (₹200)
- Himalaya Face Cream (₹320)
- Tresemme Hair Serum (₹380)
- Colorbar Eyeshadow (₹650)

## Customization

### Adding New Products
Edit `js/script.js` and add products to the `products` array:

```javascript
const products = [
    // existing products...
    { 
        id: 11, 
        name: 'Your Product Name', 
        price: 500, 
        image: 'image-url', 
        category: 'Makeup', 
        description: 'Product description' 
    }
];
```

### Changing Colors
Edit `css/style.css` to customize the color scheme. The primary color is `#fc2779` (pink).

### Adding More Categories
1. Add category button in `products.html`
2. Update `filterByCategory()` function in `js/script.js`

## Academic Use

This project is suitable for:
- 1st-year B.Tech mini projects
- Web development assignments
- Portfolio projects
- Learning HTML, CSS, and JavaScript

## Future Enhancements

After completing this basic version, consider adding:
- Product reviews and ratings
- Wishlist functionality
- Order history page
- Admin dashboard
- Real payment integration (Razorpay/Stripe)
- Backend with PHP/MySQL/Node.js
- Database integration

## Troubleshooting

### Cart not saving?
- Check if localStorage is enabled in your browser
- Try using a different browser

### Login not working?
- Clear browser localStorage and try again
- Check browser console for errors (F12)

### Images not loading?
- The project uses placeholder images from Unsplash
- Add your own images to the `images/` folder and update paths

## License

This is an educational project. Feel free to modify and use it for learning purposes.

## Support

For issues or questions, refer to the code comments or modify the code as needed for your requirements.
