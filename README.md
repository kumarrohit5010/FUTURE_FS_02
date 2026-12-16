# CRM – Customer Relationship Management System

A modern, full-stack Customer Relationship Management (CRM) application developed using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. The platform helps businesses manage customer inquiries, track leads, organize follow-ups, and monitor lead progress through an intuitive admin dashboard.

## 🚀 Features

- **Secure Authentication:** JWT-based admin login and authentication.
- **Lead Management:** Create, view, update, and manage customer leads.
- **Public Contact Form:** Allow potential customers to submit inquiries.
- **Admin Dashboard:** View and manage customer inquiries from one place.
- **Lead Status Tracking:** Track leads through different stages, such as New, Contacted, Qualified, and Converted.
- **Lead Details:** View individual customer information.
- **Follow-up Notes:** Add notes and maintain communication history.
- **RESTful APIs:** Structured backend APIs for frontend integration.
- **Responsive UI:** Clean and user-friendly interface.

## 🛠️ Tech Stack

**Frontend**
- React.js
- React Router DOM
- Tailwind CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt.js

## 📂 Project Structure

```text
CRM/
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── Controllers/
│   ├── Models/
│   ├── Routes/
│   ├── Middleware/
│   ├── Config/
│   └── index.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CRM
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

```bash
cd frontend
npm install
npm run dev
```

## 🎯 Project Objective

The main objective of this project is to simplify customer relationship management by providing businesses with a centralized platform to manage leads, track customer interactions, and improve follow-up efficiency.

## 👨‍💻 Author

**Rohit Kumar Yadav**

GitHub: [kumarrohit5010](https://github.com/kumarrohit5010)

---

⭐ If you find this project useful, consider giving it a star!