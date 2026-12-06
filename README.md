# Lavanova – Full Stack E-Commerce Web Application

## About the Project

Lavanova is a full-stack e-commerce web application developed using the MERN stack. The application provides users with a simple and convenient online shopping experience through an interactive user interface and essential shopping functionalities.

The main objective of this project is to implement core e-commerce features such as product browsing, searching, cart management, wishlist management, user authentication, and order placement.

## Technologies Used

- **Frontend:** React.js, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Version Control:** Git and GitHub

## Key Features

### 1. Product Management
- Display available products.
- View product information and prices.
- Search products easily.

### 2. Shopping Cart
- Add products to the cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- View the total price.

### 3. Wishlist
- Add favourite products to the wishlist.
- Remove products from the wishlist.
- Save wishlist items using browser local storage.

### 4. User Authentication
- User registration and login.
- Access shopping features through user accounts.

### 5. Order Management
- Place orders through the application.
- Manage the checkout process.

### 6. User Interface
- Interactive navigation bar.
- Product cards with images and details.
- Search functionality.
- User-friendly shopping interface.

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
│       ├── component/
│       ├── page/
│       └── store/
├── .gitignore
└── README.md
```

## Installation and Execution

### Step 1: Clone the Repository

```bash
git clone https://github.com/lavanya-8571/Lavanova.git
cd Lavanova
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

Configure the MongoDB connection string in a `.env` file inside the backend folder.

```env
MONGO_URI=your_mongodb_connection_string
```

### Step 3: Run the Backend

```bash
npm run dev
```

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 5: Run the Frontend

```bash
npm start
```

Open the application at:

http://localhost:3000

## Future Enhancements

- Online payment gateway integration.
- Admin dashboard.
- Product reviews and ratings.
- Order tracking.
- Improved mobile responsiveness.

## Repository

GitHub: https://github.com/lavanya-8571/Lavanova
