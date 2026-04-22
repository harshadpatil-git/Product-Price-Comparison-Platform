# 🛒 PriceCompare — Product Price Comparison Web Application

A full-stack MERN web application that compares product prices across multiple e-commerce platforms (Amazon, Flipkart, Snapdeal, Croma, Reliance Digital) and lets users redirect to the selected platform to complete their purchase.

> **Note:** This application uses a **fake dataset** stored in MongoDB for demonstration purposes. However, the "Buy" links redirect to **real search pages** on actual e-commerce platforms.

---

## ✨ Features

- 🔍 **Product Search** — Search across 100+ products by name, brand, or category
- 📊 **Price Comparison Table** — Side-by-side comparison of prices across platforms
- 💰 **Best Deal Highlight** — Lowest price is visually highlighted with a glowing badge
- 🏷️ **Filters** — Filter by category, brand, and price range
- 📈 **Sorting** — Sort by lowest price, highest price, or best rating
- 📱 **Responsive Design** — Works on desktop, tablet, and mobile
- 🌙 **Dark Mode** — Toggle between light and dark themes
- 🔗 **Real Buy Links** — Clicking "Buy" redirects to the actual platform search page
- ⚡ **Fast Loading** — Skeleton loaders and smooth animations

---

## 🛠️ Technology Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | React.js, Vite, React Router |
| Backend   | Node.js, Express.js         |
| Database  | MongoDB, Mongoose            |
| Styling   | Vanilla CSS (Custom Design System) |
| Icons     | React Icons                  |
| HTTP      | Axios                        |

---

## 📂 Folder Structure

```
price-compare/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── products.js        # API logic
│   ├── data/
│   │   └── seedData.js        # 100-product generator
│   ├── models/
│   │   └── Product.js         # Mongoose schema
│   ├── routes/
│   │   └── products.js        # API routes
│   ├── .env                   # Environment variables
│   ├── package.json
│   ├── seed.js                # Database seeder
│   └── server.js              # Express server
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ComparisonTable.jsx / .css
│   │   │   ├── Filters.jsx / .css
│   │   │   ├── Footer.jsx / .css
│   │   │   ├── Navbar.jsx / .css
│   │   │   └── ProductCard.jsx / .css
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx / .css
│   │   │   ├── ProductDetailPage.jsx / .css
│   │   │   └── SearchResultsPage.jsx / .css
│   │   ├── App.jsx / .css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started — Step-by-Step Guide

### Prerequisites

Make sure you have the following installed on your system:

| Software  | Version   | Download Link |
|-----------|-----------|---------------|
| Node.js   | v18+      | https://nodejs.org |
| MongoDB   | v6+       | https://www.mongodb.com/try/download/community |
| Git       | Latest    | https://git-scm.com |

> **Tip:** After installing Node.js, verify by running `node --version` and `npm --version` in your terminal.

---

### Step 1 — Clone / Navigate to the Project

```bash
cd path/to/price-compare
```

---

### Step 2 — Start MongoDB

**Option A — MongoDB installed locally:**
```bash
mongod
```

**Option B — Using MongoDB Compass:**
Open MongoDB Compass and connect to `mongodb://localhost:27017`

**Option C — MongoDB Atlas (Cloud):**
Update `MONGO_URI` in `backend/.env` with your Atlas connection string.

---

### Step 3 — Setup Backend

```bash
cd backend
npm install
```

---

### Step 4 — Seed the Database

```bash
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing products
✅ Seeded 100 products successfully!
```

---

### Step 5 — Start the Backend Server

```bash
npm run dev
```

The server starts at `http://localhost:5000`.

Test it by visiting: `http://localhost:5000/api/products` — you should see JSON data.

---

### Step 6 — Setup Frontend

Open a **new terminal window**:

```bash
cd frontend
npm install
```

---

### Step 7 — Start the Frontend

```bash
npm run dev
```

The app opens at `http://localhost:5173`.

---

### Step 8 — Use the Application

1. Open `http://localhost:5173` in your browser
2. Search for products (e.g., "iPhone", "MacBook", "Sony")
3. Browse categories
4. Click on a product to see the comparison table
5. Click "Buy Now" to be redirected to the real platform
6. Try dark mode with the 🌙 toggle in the navbar
7. Use filters and sorting on the search results page

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (supports `category`, `brand`, `minPrice`, `maxPrice`, `sort` query params) |
| GET | `/api/products/search?q=keyword` | Search products by keyword |
| GET | `/api/products/:id` | Get single product by ID |
| GET | `/api/products/filters` | Get available categories and brands |

### Example API Calls

```bash
# Get all smartphones
curl http://localhost:5000/api/products?category=Smartphones

# Search for "MacBook"
curl http://localhost:5000/api/products/search?q=MacBook

# Get product P101
curl http://localhost:5000/api/products/P101

# Sort by lowest price
curl http://localhost:5000/api/products?sort=price_asc
```

---

## 🗄️ MongoDB Schema

```javascript
{
  product_id: "P101",           // Unique ID
  name: "iPhone 15 128GB",     // Product name
  category: "Smartphones",      // Category
  brand: "Apple",               // Brand
  description: "6.1 inch...",   // Description
  image: "https://...",         // Image URL
  stores: [                     // Array of store listings
    {
      store: "Amazon",
      price: 72999,
      rating: 4.5,
      buy_link: "https://www.amazon.in/s?k=iPhone+15+128GB"
    }
  ]
}
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| `MongoServerError: connect ECONNREFUSED` | Make sure MongoDB is running. Start it with `mongod` |
| `EACCES: permission denied` | Run terminal as Administrator |
| Frontend shows no products | Make sure the backend is running and the database is seeded |
| `Module not found` errors | Run `npm install` in both `backend/` and `frontend/` directories |
| Port 5000 already in use | Change `PORT` in `backend/.env` to another port (e.g., 5001) |
| CORS errors | Make sure the backend has `cors()` middleware enabled (already configured) |

---

## 🔮 Future Improvements

- [ ] User authentication (login/signup)
- [ ] Admin dashboard to add/edit products
- [ ] Wishlist / favorites feature
- [ ] Price history trend graph
- [ ] Email alerts for price drops
- [ ] Real-time web scraping integration
- [ ] Product reviews and ratings
- [ ] PWA (Progressive Web App) support

---

## 📄 License

This project is for educational purposes. Built as a student internship project.

---

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons)
- Font: [Inter](https://fonts.google.com/specimen/Inter) by Google Fonts
