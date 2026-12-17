# LeadFlow CRM

A full-stack Customer Relationship Management (CRM) application built with the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. LeadFlow CRM helps administrators manage customer inquiries, track leads, monitor their status, and maintain follow-up notes through a centralized dashboard.

## 🌐 Live Demo

- **Frontend:** https://leadflowcrm02.vercel.app
- **Backend API:** https://future-fs-02-wyl5.onrender.com
- **GitHub Repository:** https://github.com/kumarrohit5010/FUTURE_FS_02

## 📌 Project Overview

LeadFlow CRM is designed to simplify lead management for businesses. It provides an admin dashboard where authorized users can manage customer inquiries, update lead statuses, and record follow-up activities.

The application also supports a public contact form through which potential customers can submit inquiries. These inquiries can then be managed from the admin dashboard.

## ✨ Features

### Authentication & Authorization
- Admin login and authentication.
- JWT-based authentication.
- Protected routes and API endpoints.
- Secure password handling.

### Lead Management
- View all customer leads.
- Add and manage lead information.
- Track lead status.
- Update lead details.
- View individual lead information.

### Public Contact Form
- Allow visitors to submit inquiries.
- Store submitted inquiries in the database.
- Make new inquiries available in the admin dashboard.

### Follow-up Notes
- Add notes to individual leads.
- Maintain customer communication history.
- View follow-up information.

### Dashboard
- Centralized admin dashboard.
- Overview of lead information.
- Organized lead management interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express.js | Backend framework and REST APIs |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios / Fetch | API communication |
| CSS | User interface styling |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 📁 Project Structure

```text
FUTURE_FS_02/
│
├── backend/
│   ├── Config/
│   │   └── db.js
│   │
│   ├── Controllers/
│   │
│   ├── Models/
│   │
│   ├── Routes/
│   │   ├── authRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── noteRoutes.js
│   │   └── dashboardRoutes.js
│   │
│   ├── Middleware/
│   │
│   ├── index.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

*Note: Adjust the folder names above if your actual repository structure differs.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kumarrohit5010/FUTURE_FS_02.git
```

### 2. Navigate to the Project

```bash
cd FUTURE_FS_02
```

### 3. Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:5173
```

If your backend implements a protected admin setup route using `process.env.ADMIN_SETUP_KEY`, also add:

```env
ADMIN_SETUP_KEY=your_private_admin_setup_key

//use this setup key for admin setup:
ADMIN_SETUP_KEY=sadhanro

```

Start the backend:

```bash
npm start
```

If your project does not have a start script, use:

```bash
node index.js
```

For development with Nodemon:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:8000
```

Make sure this variable name matches the one used in your frontend API configuration.

Start the frontend:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## 🔐 Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `FRONTEND_URL` | Allowed frontend origin for CORS |
| `ADMIN_SETUP_KEY` | Optional secret for a protected admin setup route, if implemented |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Security reminders:**
- Never commit `.env` files to GitHub.
- Never expose `JWT_SECRET` or `ADMIN_SETUP_KEY` in frontend code.
- Use strong, unique secrets in production.
- Configure production environment variables in Render and Vercel.
- Do not publish real database credentials.

## 🔌 API Overview

The backend exposes REST API routes under the following prefixes:

| Route Prefix | Purpose |
|---|---|
| `/api/auth` | Authentication |
| `/api/leads` | Lead management |
| `/api/notes` | Lead follow-up notes |
| `/api/dashboard` | Dashboard information |

The exact endpoints and HTTP methods depend on the implemented route handlers.

### Example API Base URLs

**Local:**
```text
http://localhost:8000
```

**Production:**
```text
https://future-fs-02-wyl5.onrender.com
```

## 🚀 Deployment

### Frontend Deployment — Vercel

1. Push your project to GitHub.
2. Import the frontend project into Vercel.
3. Set the frontend root directory to `frontend`.
4. Configure the build command as `npm run build`.
5. Configure the output directory as `dist`.
6. Add the production environment variable:

```env
VITE_API_URL=https://future-fs-02-wyl5.onrender.com
```

7. Deploy the application.

### Backend Deployment — Render

1. Connect your GitHub repository to Render.
2. Create a Web Service.
3. Set the root directory to `backend`.
4. Set the build command:

```bash
npm install
```

5. Set the start command:

```bash
npm start
```

6. Add the required backend environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=https://leadflowcrm02.vercel.app
```

7. Add `ADMIN_SETUP_KEY` only if your backend implements it.
8. Deploy the backend.

## 🧪 Testing the Application

You can test the complete workflow:

1. Open the public contact form.
2. Submit a new customer inquiry.
3. Log in as an administrator.
4. Open the dashboard.
5. Verify that the submitted lead appears.
6. Open the All Leads page.
7. Change the lead status to Contacted.
8. Open the lead details.
9. Add a follow-up note.
10. Verify that the note is saved and displayed.

## 🔒 Security

LeadFlow CRM uses security practices such as:

- JWT-based authentication.
- Password hashing with bcryptjs.
- Protected backend routes.
- Environment variables for sensitive configuration.
- CORS configuration to control permitted frontend origins.

Security features should be verified against the actual backend implementation before being treated as production guarantees.

## 👨‍💻 Developer

**Rohit Kumar Yadav**

- GitHub: https://github.com/kumarrohit5010
- Project: LeadFlow CRM

## 📄 License

This project is developed for educational and portfolio purposes.

---

**LeadFlow CRM — Manage Leads. Build Relationships. Grow Your Business.**
