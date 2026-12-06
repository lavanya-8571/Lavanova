# Lavanova – MERN Stack E-Commerce Website

Lavanova is a full-stack e-commerce web application that allows users to browse products, manage their shopping cart, save favourite products to a wishlist, and place orders.

## Features

- Browse available products
- Search for products
- View product details
- Add products to the shopping cart
- Increase or decrease product quantities
- Add and remove products from the wishlist
- Wishlist data saved in browser local storage
- User authentication
- Place orders through the application
- Responsive navigation and user-friendly interface

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Project Structure

```text
Lavanova/
├── backend/
│   ├── models/
│   ├── routes/
│   └── app.js
├── frontend/
│   ├── public/
│   └── src/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/lavanya-8571/Lavanova.git
cd Lavanova
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder and configure your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Do not upload your actual database credentials or secret keys to GitHub.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm start
```

The application should open at:

http://localhost:3000

## Future Enhancements

- Online payment integration
- Admin dashboard
- Product reviews and ratings
- Order tracking
- Improved mobile responsiveness

## Project Attribution

This project is based on an existing open-source e-commerce starter repository:

Original repository: https://github.com/hanwenzhang123/e-commerce-shopping-cart

The application has been customized with additional UI improvements and wishlist functionality.

