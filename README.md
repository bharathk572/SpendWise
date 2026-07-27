# 💰 SpendWise

<p align="center">

![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.7-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens)

</p>

<p align="center">

A modern full-stack Expense Tracker built using <b>Spring Boot</b>, <b>React</b>, <b>TypeScript</b>, <b>Tailwind CSS</b>, and <b>MySQL</b>.

Track expenses, manage categories, visualize spending, and securely manage your finances using JWT Authentication.

</p>

---

# 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Screenshots](#-screenshots)
- [API Documentation](#-api-documentation)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

# 📖 Overview

SpendWise is a full-stack expense tracking application that enables users to securely manage their personal finances through a modern and responsive interface.

The application provides:

- 🔐 Secure JWT Authentication
- 💸 User-specific Expense Management
- 📂 User-specific Categories
- 📊 Interactive Dashboard
- 🔍 Search & Filtering
- ↕ Sorting & Pagination
- 📱 Responsive UI
- 🌐 RESTful API

The backend follows a layered Spring Boot architecture while the frontend follows a reusable component-based React architecture.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Password Encryption (BCrypt)
- Protected Routes

---

## 💸 Expense Management

- Add Expense
- Update Expense
- Delete Expense
- Search Expenses
- Filter by Category
- Sort by Date
- Sort by Amount
- Pagination

---

## 📂 Category Management

- Add Category
- Update Category
- Delete Category
- User-specific Categories

---

## 📊 Dashboard

- Total Expenses
- Monthly Expense Summary
- Category-wise Expense Breakdown
- Recent Expenses
- Interactive Charts

---

## ⚙ Additional Features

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

---

# 📁 Project Structure

```text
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
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── expenses.png
│   ├── categories.png
│   ├── add-expense.png
│   └── swagger.png
│
├── README.md
└── .gitignore
```

---

# 🏗 Architecture

```text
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

---

# 📸 Screenshots

## 🔐 Login

![Login](screenshots/login.png)

---

## 📝 Register

![Register](screenshots/register.png)

---

## 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 💸 Expenses

![Expenses](screenshots/expenses.png)

---

## 📂 Categories

![Categories](screenshots/categories.png)

---

## ➕ Add Expense

![Add Expense](screenshots/add-expense.png)

---

## 📚 Swagger API

![Swagger](screenshots/swagger.png)

---

# 📚 API Documentation

Swagger UI is available after starting the backend.

```
http://localhost:8081/swagger-ui/index.html
```

---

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

mvn clean install

mvn spring-boot:run
```

Backend runs at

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

Frontend runs at

```
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend

Configure `src/main/resources/application.properties`

```properties
# Server Configuration
server.port=8081

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker
spring.datasource.username=your_username
spring.datasource.password=your_password

# Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

## Frontend

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:8081
```

---

# 🚀 Future Enhancements

- Export Expenses to CSV
- Export Expenses to PDF
- Budget Planning
- Dark Mode
- Email Reports
- Profile Management
- Multi-Currency Support
- Mobile Application

---

# 👨‍💻 Author

**Bharath K**

Computer Science and Engineering Student

SSN College of Engineering

GitHub

https://github.com/bharathk572

---

## ⭐ If you found this project useful, consider giving it a star!