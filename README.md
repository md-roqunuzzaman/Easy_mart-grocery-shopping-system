<div align="center">

# 🛒 EasyMart — Full-Stack Grocery Shopping System

### A fully functional grocery shopping platform with real-time cart & wishlist, secure Stripe payments, and a complete admin management dashboard.

<p>
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" />
  <img src="https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white" />
  <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/github/languages/top/md-roqunuzzaman/easymart?style=flat-square" />
  <img src="https://img.shields.io/github/last-commit/md-roqunuzzaman/easymart?style=flat-square" />
  <img src="https://img.shields.io/github/license/md-roqunuzzaman/easymart?style=flat-square" />
  <img src="https://img.shields.io/github/stars/md-roqunuzzaman/easymart?style=flat-square" />
</p>

[🔗 Live Website](https://lnkd.in/ekXFA9i9) · [💻 Frontend Repo](https://lnkd.in/ekXFA9i9) · [⚙️ Backend Repo](https://lnkd.in/eAMPGncN) · [🛡️ Admin Panel](https://lnkd.in/egK6qzPf)

</div>

<br/>

## 📖 About The Project

**EasyMart** is a fully functional full-stack grocery shopping platform focused on real-world e-commerce features — from browsing and cart management to secure payments and a complete admin dashboard. The project emphasizes **functional completeness**: authentication, cart & wishlist, Stripe payments, order history, and full admin control, all wrapped in a clean, responsive UI.

<br/>

## ✨ Core User Features

- 🔒 **Login required** to add products to cart or wishlist
- 🔍 **Browse & search** products
- 🛒 **Cart & Wishlist** with real-time updates (React Query)
- 💳 **Secure payments** via Stripe integration
- 🧾 **Order history** — view past orders after successful payment
- 📱 **Responsive UI** built with React + Tailwind CSS

<br/>

## 🛠️ Admin Features

- 📊 **Admin dashboard** for analytics & monitoring
- 👥 **User management** — view, delete, and promote users to admin
- 🧺 **Product management** — add, update, delete products
- 📦 **Order monitoring** — track all orders and payment status
- 📧 **Newsletter subscriptions** received via Nodemailer

<br/>

## 💻 Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React, Tailwind CSS, React Router, TanStack Query |
| **Backend** | Express.js, Axios |
| **Database** | MongoDB |
| **Authentication & Authorization** | Firebase Auth + JWT |
| **Payments** | Stripe API |
| **Emails** | Nodemailer |

<br/>

## 🖼️ Screenshots

<div align="center">
<img src="https://via.placeholder.com/800x450?text=Home+Page" width="45%" />
<img src="https://via.placeholder.com/800x450?text=Product+%26+Cart+Page" width="45%" />
<img src="https://via.placeholder.com/800x450?text=Checkout+%2F+Stripe+Payment" width="45%" />
<img src="https://via.placeholder.com/800x450?text=Admin+Dashboard" width="45%" />
</div>

> Replace the placeholder images above with actual screenshots of your app (store them in a `/screenshots` folder in your repo).

<br/>

## 🔑 Admin Panel Access (Demo)

```
Email:    khanrokon5000@gmail.com
Password: 123456aA
```

> ⚠️ These admin credentials are provided **for testing/demo purposes only**.

<br/>

## 🚀 Getting Started

### Prerequisites

```bash
node >= 18.x
npm >= 9.x
Firebase project (for Authentication)
MongoDB Atlas account
Stripe account (for payment integration)
```

### Installation

1. **Clone the repositories**
   ```bash
   git clone https://lnkd.in/ekXFA9i9   # Frontend
   git clone https://lnkd.in/eAMPGncN   # Backend
   ```

2. **Install dependencies** (in both client and server folders)
   ```bash
   npm install
   ```

3. **Set up environment variables**

   In the **client** folder, create `.env.local`:
   ```env
   VITE_apiKey=your_firebase_api_key
   VITE_authDomain=your_firebase_auth_domain
   VITE_projectId=your_firebase_project_id
   VITE_storageBucket=your_firebase_storage_bucket
   VITE_messagingSenderId=your_firebase_sender_id
   VITE_appId=your_firebase_app_id
   VITE_stripe_publishable_key=your_stripe_publishable_key
   ```

   In the **server** folder, create `.env`:
   ```env
   PORT=5000
   DB_USER=your_mongodb_username
   DB_PASS=your_mongodb_password
   ACCESS_TOKEN_SECRET=your_jwt_secret
   STRIPE_SECRET_KEY=your_stripe_secret_key
   EMAIL_USER=your_nodemailer_email
   EMAIL_PASS=your_nodemailer_app_password
   ```

4. **Run the development servers**
   ```bash
   # In /server
   npm run start

   # In /client (separate terminal)
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser 🎉

<br/>

## 🔌 API Endpoints

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| `GET` | `/products` | Get all products | ❌ |
| `GET` | `/products/:id` | Get a single product | ❌ |
| `POST` | `/products` | Add a new product | ✅ (Admin) |
| `PATCH` | `/products/:id` | Update a product | ✅ (Admin) |
| `DELETE` | `/products/:id` | Delete a product | ✅ (Admin) |
| `GET` | `/cart` | Get user's cart items | ✅ |
| `POST` | `/cart` | Add item to cart | ✅ |
| `DELETE` | `/cart/:id` | Remove item from cart | ✅ |
| `GET` | `/wishlist` | Get user's wishlist | ✅ |
| `POST` | `/wishlist` | Add item to wishlist | ✅ |
| `POST` | `/create-payment-intent` | Create Stripe payment intent | ✅ |
| `GET` | `/orders` | Get user's order history | ✅ |
| `GET` | `/orders/all` | Get all orders (admin) | ✅ (Admin) |
| `GET` | `/users` | Get all users | ✅ (Admin) |
| `PATCH` | `/users/admin/:id` | Promote user to admin | ✅ (Admin) |
| `DELETE` | `/users/:id` | Delete a user | ✅ (Admin) |
| `POST` | `/newsletter` | Subscribe to newsletter | ❌ |

<br/>

## 📁 Project Structure

```
easymart/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── firebase/
│   │   │   └── firebase.config.js
│   │   ├── hooks/
│   │   └── App.jsx
│   └── package.json
├── server/
│   ├── index.js
│   ├── routes/
│   └── package.json
└── README.md
```

<br/>

## 💡 Key Focus & Learnings

- Functional completeness: authentication, cart & wishlist, payments, orders, and admin management
- Secure authentication & authorization with Firebase + JWT
- Real-time cart and wishlist updates using TanStack Query
- End-to-end full-stack integration for a real-world shopping experience

<br/>

## 🗺️ Roadmap

- [ ] Add product reviews & ratings
- [ ] Add order tracking with delivery status
- [ ] Add coupon/discount code system
- [ ] Add multi-image upload for products
- [ ] Write unit & integration tests

<br/>

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<br/>

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<br/>

## 📬 Contact

**Md Roqunuzzaman Saikat**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/roqunuzzaman-saikat-65035a267/)
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-client-tau-beige.vercel.app/)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:khanrokon571@gmail.com)

<div align="center">

⭐ **If you found this project helpful, consider giving it a star!** ⭐

`#mern` `#react` `#firebase` `#stripe` `#mongodb` `#fullstack` `#webdevelopment` `#portfolio`

</div>
