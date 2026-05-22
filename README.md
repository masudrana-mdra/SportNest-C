# 🏟️ SportNest — Sports Facility Booking Platform

SportNest is a modern full-stack sports facility booking platform where users can explore sports venues, view detailed facility information, and book playgrounds seamlessly through a clean and responsive user interface.

This project was developed to demonstrate modern full-stack development practices including authentication, protected routes, REST APIs, database integration, responsive UI design, and production deployment workflows.

---

## Live Website

Client Live Link:

https://sportnest-mdra.vercel.app

---

## Main Features

- User Registration and Login System
- Google Authentication
- Private and Protected Routes
- Browse Sports Facilities
- View Facility Details
- Add New Facilities
- Update Existing Facilities
- Delete Facilities

## 📅 Booking System
- Book Sports Facilities
- Manage User Bookings
- Dynamic Booking Management
- Real-time Data Rendering

## 🎨 User Experience
- Fully Responsive Design
- Dark & Light Theme
- Modern UI/UX
- Loading & Error Handling
- Toast Notifications
- Smooth Animations

---

# 🛠️ Technologies Used

## Frontend
- Next.js
- React.js
- Tailwind CSS
- Framer Motion
- Axios
- React Hook Form

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication
- Better Auth
- Google OAuth

## Deployment
- Vercel (Frontend)
- https://sportnest.vercel.app/
- Render (Backend)
- https://sportnest-api-01.onrender.com/

---

# 📦 NPM Packages

## Frontend Packages

| Package | Purpose |
|---|---|
| next | React Framework |
| react | Frontend Library |
| tailwindcss | Styling Framework |
| axios | API Communication |
| better-auth | Authentication |
| react-hook-form | Form Handling |
| framer-motion | Animations |
| react-hot-toast | Notifications |
| lucide-react | Icons |

---

## Installation Process

### Clone Repository

```bash
git clone https://github.com/masudranamdra/SportNest-Client.git
```

### Move to Project Folder

```bash
cd SportNest-Client
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

---

## Environment Variables

Create a `.env.local` file and add the following variables:

```env
NEXT_PUBLIC_API_URL=
BETTER_AUTH_URL=
BETTER_AUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

# 📁 Project Structure

## Client Structure

```bash
SportNest-Client/
│
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   └── data/
│
├── .env.local
├── next.config.mjs
├── package.json
└── README.md
```

---

## Responsive Design

This project is fully responsive and optimized for:

- Mobile Devices
- Tablets
- Laptops
- Desktop Devices

---

## Developer Information

Name: Masud Rana

GitHub:
https://github.com/masudranamdra

Email:
masud.dev01@gmail.com

---

## License

This project is created for educational and learning purposes only.


Server :

# SportNest - Sports Facility Booking Platform (Server)

## Project Overview

SportNest Server is the backend API server for the SportNest sports facility booking platform. It manages authentication, facilities, bookings, and database operations using Node.js, Express.js, and MongoDB.

This project was developed to practice and demonstrate backend development concepts learned during coursework, including REST API creation, CRUD operations, authentication, database integration, middleware, and server deployment.

---

## Live Server URL

Server Live Link:

https://sportnest-mdra.onrender.com

---

## Main Features

- REST API Development
- User Authentication System
- Google Authentication Support
- Facility Management System
- Booking Management System
- CRUD Operations
- MongoDB Database Integration
- Protected API Routes
- Middleware Implementation
- Error Handling System
- Environment Variable Security
- CORS Configuration

---

## Technologies Used

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- Better Auth
- Google OAuth

### Deployment
- Render

---

## NPM Packages Used

| Package Name | Purpose |
|--------------|---------|
| express | Backend Framework |
| mongodb | MongoDB Database Driver |
| mongoose | MongoDB ODM |
| cors | Cross-Origin Resource Sharing |
| dotenv | Environment Variables |
| cookie-parser | Cookie Handling |
| nodemon | Development Server |
| better-auth | Authentication System |

---

# ⚙️ Installation Guide

## Clone Repositories

### Client

```bash
git clone https://github.com/masudrana-mdra/SportNest-Client
```

### Server

```bash
git clone https://github.com/masudrana-mdra/SportNest-ServerR
```

---

# 🚀 Client Setup

```bash
cd SportNest-Client
npm install
npm run dev
```

---

# 🚀 Server Setup

```bash
cd SportNest-Server
npm install
npm run dev
```

---

# 🔑 Environment Variables

## Client (.env.local)

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_BETTER_AUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

## Server (.env)

```env
PORT=
MONGODB_URI=
CLIENT_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
JWT_SECRET=
```

---

# 🔌 API Endpoints

## Authentication

```http
POST /api/auth/sign-in
POST /api/auth/sign-up
GET  /api/auth/get-session
```

---

## Facilities

```http
GET    /api/facilities
GET    /api/facilities/:id
POST   /api/facilities
PUT    /api/facilities/:id
DELETE /api/facilities/:id
```

---

## Bookings

```http
GET    /api/bookings
POST   /api/bookings
DELETE /api/bookings/:id
```

---

# 📱 Responsive Design

SportNest is fully optimized for:

- Mobile Devices
- Tablets
- Laptops
- Desktop Screens

---

# 🔒 Security Features

- Protected Routes
- Secure Authentication
- Environment Variable Security
- CORS Protection
- Cookie-based Session Handling
- API Validation
- Error Handling Middleware

---

# 🚀 Deployment

## Frontend Deployment
- Platform: Vercel

## Backend Deployment
- Platform: Render

---

# 👨‍💻 Developer Information

## Masud Rana

### GitHub
:contentReference[oaicite:2]{index=2}

### Email
masud.dev01@gmail.com

---

# 📄 License

This project is developed for educational and learning purposes.

---

# ⭐ Final Notes

SportNest demonstrates a modern full-stack architecture using Next.js, Express.js, MongoDB, Better Auth, and production deployment workflows through Vercel and Render.

The project is fully responsive, production-ready, and optimized for modern web application standards.