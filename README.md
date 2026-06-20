# 🌸 Service Booking Platform

## 📌 Project Overview

The Service Booking Platform is a Full Stack Web Application developed as part of the Week 7 Full Stack Development assignment. The platform enables users to browse beauty and wellness services, schedule appointments using a calendar and time picker, manage bookings, and track booking statuses.

The application is built using React.js for the frontend, Node.js and Express.js for the backend, and MongoDB Atlas as the database.

---

## 🎯 Week 7 Objectives

### Backend

- Design database for services
- Design database for bookings
- Design database for payments
- Design database for notifications

### Frontend

- Build service listing pages
- Implement booking form
- Add calendar date picker
- Add time slot picker

### Authentication

- User Registration
- User Login
- User Profiles

### Client Requirements

- Browse services
- Book appointments
- Track booking status
- Manage bookings

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- User Profile Management

## Service Management

- View all available services
- Service details display
- Service pricing display
- Service duration display
- Service images

## Booking Management

- Book appointments
- Select appointment date
- Select appointment time
- View booking history
- Delete bookings
- Update booking status

## Booking Status Workflow

```text
Pending
   ↓
Confirmed
   ↓
Completed

OR

Pending
   ↓
Cancelled
```

---

# 💄 Available Services

- Hair Cut
- Facial Treatment
- Spa Therapy
- Bridal Makeup
- Manicure
- Cleanup

---

# 🛠️ Technology Stack

## Frontend

- React.js
- React Router DOM
- Axios
- React DatePicker
- CSS3

## Backend

- Node.js
- Express.js

## Database

- MongoDB Atlas
- Mongoose

## Development Tools

- VS Code
- Git
- GitHub
- Postman

---

# 🗄️ Database Design

## Users Collection

```json
{
  "_id": "",
  "name": "",
  "email": "",
  "password": ""
}
```

## Services Collection

```json
{
  "_id": "",
  "title": "",
  "description": "",
  "price": "",
  "duration": "",
  "image": ""
}
```

## Bookings Collection

```json
{
  "_id": "",
  "userId": "",
  "serviceId": "",
  "bookingDate": "",
  "timeSlot": "",
  "status": "Pending"
}
```

## Payments Collection

```json
{
  "_id": "",
  "bookingId": "",
  "amount": "",
  "paymentStatus": ""
}
```

## Notifications Collection

```json
{
  "_id": "",
  "userId": "",
  "message": "",
  "status": ""
}
```

---

# 📂 Project Structure

```bash
SERVICE-BOOKING-PLATFORM

├── backend
│
├── controllers
│   ├── authController.js
│   ├── bookingController.js
│   └── serviceController.js
│
├── models
│   ├── User.js
│   ├── Booking.js
│   └── Service.js
│
├── routes
│   ├── authRoutes.js
│   ├── bookingRoutes.js
│   └── serviceRoutes.js
│
├── server.js
│
├── frontend
│
├── src
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Booking.jsx
│   │   └── MyBookings.jsx
│   │
│   ├── components
│   ├── App.jsx
│   └── main.jsx
│
├── screenshots
│
└── README.md
```

---

# 📸 Screenshots

## Home Page

![Home](screenshots/home1.png)

![Services](screenshots/home2.png)

![More Services](screenshots/home3.png)

---

## Registration

![Register](screenshots/register.png)

![Register Success](screenshots/registersuccessful.png)

---

## Login

![Login](screenshots/login.png)

![Login Success](screenshots/loginsuccessful.png)

---

## Booking Process

![Book Service](screenshots/book1.png)

![Book Appointment](screenshots/book-appointment.png)

![Booking Confirmed](screenshots/bookingconfirmed.png)

![Booking Success](screenshots/bookingsuccessful.png)

---

## My Bookings

![My Bookings](screenshots/mybookings.png)

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/PittaShirisha-hub/Week7-part1--06-Fullstack-Webthism.git
```

---

## Backend Setup

```bash
cd backend

npm install

node server.js
```

Backend Server:

```bash
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend Server:

```bash
http://localhost:5173
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=mongodb+srv://admin:Admin12345@cluster0.oheks6m.mongodb.net/serviceBookingDB?retryWrites=true&w=majority&appName=Cluster0

JWT_SECRET=mysecretkey
```

---

# 📡 API Endpoints

## Authentication APIs

```http
POST /api/auth/register
POST /api/auth/login
```

## Service APIs

```http
GET /api/services
POST /api/services
PUT /api/services/:id
DELETE /api/services/:id
```

## Booking APIs

```http
GET /api/bookings
POST /api/bookings
PUT /api/bookings/:id
DELETE /api/bookings/:id
```

---

# 📅 Booking Workflow

```text
Browse Services
        ↓
Select Service
        ↓
Book Now
        ↓
Choose Date
        ↓
Choose Time Slot
        ↓
Confirm Booking
        ↓
Booking Saved
        ↓
View In My Bookings
        ↓
Update Status
```

---

# ✅ Deliverables Achieved

### Database Designed

- Users Collection
- Services Collection
- Bookings Collection
- Payments Collection
- Notifications Collection

### Service Listing Pages Working

- Services fetched from MongoDB
- Dynamic service cards displayed

### Booking Form Implemented

- Calendar date picker
- Time slot picker
- Booking confirmation

### User Authentication Working

- Registration
- Login
- User profile support

### GitHub Progress Maintained

- Multiple commits completed
- Source code pushed to GitHub

---

# 🔮 Future Enhancements

- Razorpay Payment Integration
- Email Notifications
- SMS Notifications
- Admin Dashboard
- Service Categories
- Ratings & Reviews
- Search and Filter Services
- Booking Analytics
- Dark Mode

---

# 👩‍💻 Author

**Shirisha Pitta**

B.Tech - Computer Science Engineering(Artificial Intelligence and Machine Learning)

Vignan Institute of Management and Technology for Women

GitHub:
https://github.com/PittaShirisha-hub

Project Repository:
https://github.com/PittaShirisha-hub/Week7-part1--06-Fullstack-Webthism

---

# 📜 License

This project was developed for educational and learning purposes as part of the Full Stack Development Week 7 Assignment.# Week7-part1--06-Fullstack-Webthism
