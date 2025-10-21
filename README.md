# BeautyBloom - Beautician E-commerce Platform

A modern, full-featured e-commerce platform for beauty products built with React, TypeScript, Vite, and Material-UI.

## 🌟 Features

- **Modern UI**: Beautiful, responsive design using Material-UI
- **Product Catalog**: Featured products with categories, ratings, and pricing
- **Shopping Experience**: 
  - Product search functionality
  - Shopping cart with badge counter
  - Category browsing (Skincare, Makeup, Hair Care, Spa)
  - Featured products showcase
- **User Features**: 
  - User account integration
  - Wishlist functionality
  - Product ratings and reviews
- **Elegant Theme**: Custom color palette designed for beauty products
  - Primary: Elegant gold/beige (#d4a574)
  - Secondary: Soft purple (#8e6c88)
  - Clean, professional layout

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - Comprehensive component library
- **Emotion** - CSS-in-JS styling

## 📦 Project Structure

```
beautician-ecommerce/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   └── HomePage.tsx      # Main homepage component
│   │   ├── App.tsx                # Main app with theme provider
│   │   ├── main.tsx               # Entry point
│   │   └── index.css              # Global styles
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🛠️ Installation

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Melny11/beautician-ecommerce.git
   cd beautician-ecommerce
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

## 🎯 Running the Application

### Development Mode

Start the frontend development server:
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
cd frontend
npm run build
```

The optimized build will be created in the `frontend/dist` directory.

### Preview Production Build

```bash
cd frontend
npm run preview
```

## 📱 Homepage Features

### Navigation Bar
- Logo and brand name
- Navigation links (Home, Shop, Categories, About, Contact)
- Search bar for products
- User account icon
- Shopping cart with item count badge

### Hero Section
- Eye-catching gradient background
- Main headline and call-to-action
- "Shop Now" and "Learn More" buttons

### Categories Section
- Visual category cards with icons
- Interactive hover effects
- Four main categories: Skincare, Makeup, Hair Care, Spa

### Featured Products
- Product grid layout (responsive)
- Product images from Unsplash
- Product details: name, category, rating, price
- "Add to Cart" buttons
- Wishlist heart icon
- Hover effects for better UX

### Benefits Section
- Three key value propositions
- Natural Ingredients
- Premium Quality
- Expert Care

### Footer
- Company information
- Quick navigation links
- Contact details
- Copyright information

## 🎨 Customization

### Theme Colors

The theme is defined in `src/App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#d4a574', // Gold/Beige
    },
    secondary: {
      main: '#8e6c88', // Soft Purple
    },
  },
});
```

### Product Data

Featured products are defined in `src/pages/HomePage.tsx`. Update the `featuredProducts` array to add/modify products.

## 🔮 Future Enhancements

- Backend API integration (Node.js/Express)
- MongoDB database for products and users
- User authentication and authorization
- Shopping cart functionality
- Checkout process with payment integration (Stripe)
- Order management system
- Admin dashboard for product management
- Product reviews and ratings system
- Email notifications
- Advanced filtering and search
- Wishlist persistence
- Mobile app version

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👤 Author

alexandr.melnychuk

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using React, TypeScript, and Material-UI
