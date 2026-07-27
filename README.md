# 💰 SpendWise

<p align="center">

A modern full-stack Expense Tracker built using <b>Spring Boot</b>, <b>React</b>, <b>TypeScript</b>, <b>Tailwind CSS</b>, and <b>MySQL</b>.

Track expenses, manage categories, visualize spending, and securely manage your finances with JWT authentication.

</p>

---

## 📖 Overview

SpendWise is a full-stack expense tracking application that helps users manage their daily expenses through a secure and intuitive interface.

The application provides:

- Secure JWT Authentication
- User-specific Expense Management
- User-specific Categories
- Interactive Dashboard
- Search & Filtering
- Sorting & Pagination
- Responsive UI
- RESTful API

The project follows a layered Spring Boot architecture on the backend and a component-based React architecture on the frontend.

---

## ✨ Features

### 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Password Encryption using BCrypt
- Protected Routes

---

### 💸 Expense Management

- Add Expense
- Update Expense
- Delete Expense
- Search Expenses
- Filter by Category
- Sort by Date / Amount
- Pagination

---

### 📂 Category Management

- Add Category
- Update Category
- Delete Category
- User-specific Categories

---

### 📊 Dashboard

- Total Expenses
- Monthly Expense Summary
- Category-wise Expense Breakdown
- Recent Expenses
- Interactive Charts

---

### ⚙ Additional Features

- Global Exception Handling
- DTO Pattern
- JPA Specifications
- Axios Interceptors
- Responsive Design
- Toast Notifications

---
# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hook Form
- React Hot Toast
- Lucide React
- Recharts

---

## Backend

- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT
- Lombok
- Maven

---

## Database

- MySQL

---

## Development Tools

- IntelliJ IDEA
- VS Code
- Postman
- Git
- GitHub

# 📁 Project Structure

```
SpendWise
│
├── backend
│   ├── config
│   ├── controller
│   ├── dto
│   ├── entity
│   ├── exception
│   ├── repository
│   ├── security
│   ├── service
│   ├── specification
│   └── util
│
├── frontend
│   ├── api
│   ├── components
│   ├── context
│   ├── hooks
│   ├── layouts
│   ├── pages
│   ├── routes
│   ├── services
│   └── types
│
├── screenshots
│
└── README.md
```
# 🏗 Architecture

```
React + TypeScript
        │
        ▼
Axios API Client
        │
        ▼
Spring Boot REST API
        │
        ▼
Spring Security + JWT
        │
        ▼
Service Layer
        │
        ▼
Repository Layer
        │
        ▼
MySQL Database
```
# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/bharathk572/SpendWise.git

cd SpendWise
```

---

## Backend

```bash
cd backend

mvn spring-boot:run
```

Backend runs on

```
http://localhost:8081
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```
# 🔑 Environment Variables

## Backend

Configure `application.properties`

```properties
spring.datasource.url=

spring.datasource.username=

spring.datasource.password=

jwt.secret=
```

---

## Frontend

Create a `.env`

```env
VITE_API_URL=http://localhost:8081
```
# 🚀 Future Enhancements

- Export Expenses to CSV/PDF
- Dark Mode
- Budget Planning
- Email Reports
- Profile Management
- Multi-Currency Support
- Mobile App
# 👨‍💻 Author

**Bharath K**

Computer Science and Engineering Student

SSN College of Engineering

GitHub:
https://github.com/bharathk572
