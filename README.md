# 📱 PhonePe Clone

A modern full-stack **PhonePe Clone** built using the MERN stack with **TypeScript**, featuring secure authentication, wallet management, peer-to-peer money transfers, and transaction history.

---

## ✨ Features

* 🔐 JWT Authentication
* 🍪 Secure HTTP-only Cookie Authentication
* 👤 User Signup & Login
* 💰 Wallet Management
* 💸 Instant Money Transfer
* 📜 Transaction History
* 🔄 Protected Routes
* ⚡ Fast & Responsive UI
* 📱 Mobile Friendly Design

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Zustand
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* JWT
* bcrypt

---

## 📂 Project Structure

```
PhonePe-Clone
│
├── frontend
│   ├── src
│   ├── components
│   ├── pages
│   ├── store
│   └── ...
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── utils
│   └── ...
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/phonepe-clone.git
```

```bash
cd phonepe-clone
```

---

### 2. Install Dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd frontend
npm install
```

---

### 3. Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=8080

MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=7d

CORS_ORIGIN=http://localhost:5173
```

---

### 4. Run the Project

Backend

```bash
npm run dev
```

Frontend

```bash
npm run dev
```

---

## 📸 Screenshots

### Home

> Add screenshot here

---

### Dashboard

> Add screenshot here

---

### Send Money

> Add screenshot here

---

### Transaction History

> Add screenshot here

---

## 🔒 Authentication Flow

* User Signup
* User Login
* JWT Access Token
* Refresh Token
* HTTP-only Cookies
* Protected APIs
* Secure Logout

---

## 💳 Wallet Features

* Automatic wallet creation during signup
* Wallet balance
* Send money to another registered user
* Balance validation before transfer
* Atomic transactions using MongoDB sessions
* Transaction history

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint               | Description           |
| ------ | ---------------------- | --------------------- |
| POST   | `/api/v1/auth/signup`  | Register User         |
| POST   | `/api/v1/auth/signin`  | Login User            |
| POST   | `/api/v1/auth/signout` | Logout User           |
| GET    | `/api/v1/auth/check`   | Verify Authentication |

---

### Wallet

| Method | Endpoint                      | Description             |
| ------ | ----------------------------- | ----------------------- |
| GET    | `/api/v1/wallet/balance`      | Get Wallet Balance      |
| POST   | `/api/v1/wallet/transfer`     | Transfer Money          |
| GET    | `/api/v1/wallet/transactions` | Get Transaction History |

---

## 📈 Future Improvements

* 🔔 Real-time payment notifications
* 📱 QR Code Payments
* 💳 Bank Account Linking
* 🏦 UPI ID Support
* 📊 Analytics Dashboard
* 🌙 Dark Mode
* 📄 Download Transaction Receipts
* 👥 Add Friends
* 🔍 Advanced Search & Filters

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/awesome-feature
```

3. Commit your changes.

```bash
git commit -m "Add awesome feature"
```

4. Push the branch.

```bash
git push origin feature/awesome-feature
```

5. Open a Pull Request.

---

## ⭐ Show Your Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.

---

## 👨‍💻 Author

**Jaynil Patil**

* GitHub: https://github.com/jaynilpatil2007
* LinkedIn: *(Add your LinkedIn profile)*

---

## 📄 License

This project is licensed under the MIT License.

Feel free to use it for learning and personal projects.
