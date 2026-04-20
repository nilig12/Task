# ShopApp - E-Commerce Application

A modern e-commerce web application built with React, Redux Toolkit, and Vite. Browse products, filter by categories, manage your cart, and place orders with a clean and responsive UI.

## Features

- **User Authentication** - Login and registration with protected routes
- **Product Browsing** - View products with pagination and category filtering
- **Shopping Cart** - Add/remove items, adjust quantities, and view order summary
- **Product Details** - Modal view with detailed product information
- **Responsive Design** - Built with Tailwind CSS for mobile and desktop
- **State Management** - Redux Toolkit for global state
- **Toast Notifications** - Real-time feedback using react-toastify

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool with HMR
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP requests
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Toastify** - Notifications

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Redux store configuration
│   ├── components/       # Reusable components (Login, Register, Navbar, etc.)
│   ├── features/         # Redux slices (auth, cart, product)
│   ├── pages/            # Page components (Home, Cart, Landing, Dashboard)
│   ├── utils/            # Axios instance and utilities
│   ├── App.jsx           # Main app component with routes
│   └── main.jsx          # Entry point
├── public/               # Static assets
└── package.json          # Dependencies
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/nilig12/Task.git
cd Task/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Demo Credentials

- **Username:** emilys
- **Password:** emilyspass

## Routes

- `/` - Landing page
- `/login` - User login
- `/register` - User registration
- `/home` - Product listing (protected)
- `/cart` - Shopping cart (protected)
- `/dashboard` - User dashboard

## License

This project is private and not licensed for public use.
