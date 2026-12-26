# ShopEase – E-Commerce Web Application

ShopEase is a responsive e-commerce web application developed using React.js. It allows users to browse products, search and filter items, manage their shopping cart and wishlist, and complete the checkout process.

## Tech Stack
- React.js
- JavaScript
- React Router
- Context API
- Tailwind CSS
- Vite
- LocalStorage

## Key Features
- Product browsing and product details
- Search, category filtering, price and rating filters
- Product sorting
- Shopping cart and wishlist management
- Cart quantity management with stock limitations
- Demo sign-up and login functionality
- User profile and order history
- Checkout form with input validation
- Guest checkout and order confirmation
- Responsive UI with light and dark themes

## Note
This project demonstrates front-end e-commerce functionality. Authentication and order management are implemented as demonstration features using client-side storage, not a production backend.


# ShopEase
E-commerce demo built with React, React Router, Context API and Tailwind CSS.

## Run
Needs Node.js 18 or later.

    npm install
    npm run dev      # open http://localhost:5173
    npm run build    # production build in dist/

## Deploy
Push to GitHub and import into Vercel (build: `npm run build`, output: `dist`).

## Limits
Demo authentication and data live in the browser (localStorage). No real payments.
