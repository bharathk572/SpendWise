# 💰 SpendWise

<p align="center">

![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.7-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens)
![License](https://img.shields.io/badge/License-MIT-green)

![GitHub last commit](https://img.shields.io/github/last-commit/bharathk572/SpendWise)
![GitHub repo size](https://img.shields.io/github/repo-size/bharathk572/SpendWise)
![GitHub stars](https://img.shields.io/github/stars/bharathk572/SpendWise?style=social)

</p>

<p align="center">

A modern full-stack <b>Personal Expense Management System</b> built using
<b>Spring Boot</b>, <b>React</b>, <b>TypeScript</b>,
<b>Tailwind CSS</b>, and <b>MySQL</b>.

Securely manage expenses, organize categories, and monitor spending through a clean, responsive, and intuitive interface powered by JWT Authentication.

</p>

---

# 🌐 Live Demo

| Service | Link |
|----------|------|
| 🌍 Frontend | https://spend-wise-sooty-nine.vercel.app |
| ⚙ Backend API | https://spendwise-backend-6fq7.onrender.com |
| 📚 Swagger Documentation | https://spendwise-backend-6fq7.onrender.com/swagger-ui/index.html |

---

# 📸 Screenshots

## Login

![Login](screenshots/login.png)

---

## Register

![Register](screenshots/register.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Expenses

![Expenses](screenshots/expenses.png)

---

## Categories

![Categories](screenshots/categories.png)

---

## Add Expense

![Add Expense](screenshots/add-expense.png)

---

## Swagger

![Swagger](screenshots/swagger.png)

---

# 🚀 Project Status

**Status:** ✅ Completed & Deployed

### Current Features

- ✅ JWT Authentication
- ✅ Expense Management (CRUD)
- ✅ Category Management (CRUD)
- ✅ Dashboard Overview
- ✅ Search Expenses
- ✅ Filtering
- ✅ Sorting
- ✅ Pagination
- ✅ Responsive Design
- ✅ Swagger API Documentation
- ✅ Cloud Deployment

---

# 📑 Table of Contents

- Overview
- Features
- Tech Stack
- Deployment
- Project Structure
- Architecture
- API Documentation
- API Endpoints
- Installation
- Environment Variables
- Future Enhancements
- Author
- License

---

# 📖 Overview

SpendWise is a full-stack personal expense management system designed to help users efficiently track and manage their daily financial transactions.

The application provides a secure platform where every user can maintain their own expenses and categories while viewing a summarized dashboard of their spending.

The project follows a modern client-server architecture where the frontend communicates with the backend through REST APIs secured using JWT Authentication.

### Key Highlights

- 🔐 Secure JWT Authentication
- 💸 User-specific Expense Management
- 📂 User-specific Categories
- 📊 Dashboard Overview
- 🔍 Search & Filtering
- ↕ Sorting
- 📄 Pagination
- 📱 Responsive User Interface
- 🌐 RESTful API Architecture
- ☁ Cloud Deployment

---

# ✨ Features

## 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- BCrypt Password Encryption
- Protected Routes
- Persistent Login Session

---

## 💸 Expense Management

- Add Expense
- Update Expense
- Delete Expense
- View All Expenses
- Search Expenses
- Filter by Category
- Sort by Amount
- Sort by Date
- Pagination

---

## 📂 Category Management

- Create Categories
- Update Categories
- Delete Categories
- User-specific Categories

---

## 📊 Dashboard

- Total Expenses
- Monthly Expenses
- Total Transactions
- Total Categories
- Recent Expenses Summary

---

## ⚙ Additional Features

- DTO Pattern
- Spring Security
- Global Exception Handling
- JPA Specifications
- Axios Interceptors
- Form Validation
- Toast Notifications
- Responsive UI
- Swagger Documentation

---

# 📊 Feature Status

| Feature | Status |
|----------|:------:|
| JWT Authentication | ✅ |
| Expense CRUD | ✅ |
| Category CRUD | ✅ |
| Dashboard Overview | ✅ |
| Search | ✅ |
| Filtering | ✅ |
| Sorting | ✅ |
| Pagination | ✅ |
| Swagger Documentation | ✅ |
| Cloud Deployment | ✅ |

---
# 🛠 Tech Stack

## Frontend

| Technology | Purpose |
|------------|---------|
| React 19 | Component-based UI |
| TypeScript | Type Safety |
| Vite | Fast Build Tool |
| Tailwind CSS | Utility-first Styling |
| React Router | Client-side Routing |
| Axios | HTTP Client |
| React Hook Form | Form Handling |
| React Hot Toast | Notifications |
| Lucide React | Icons |

---

## Backend

| Technology | Purpose |
|------------|---------|
| Spring Boot | REST API Development |
| Spring Security | Authentication & Authorization |
| Spring Data JPA | ORM |
| Hibernate | Persistence Provider |
| JWT | Stateless Authentication |
| Lombok | Boilerplate Reduction |
| Maven | Dependency Management |

---

## Database

| Technology | Purpose |
|------------|---------|
| MySQL | Relational Database |

---

## Deployment

| Component | Platform |
|-----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | Railway |

---

# 📁 Project Structure

```text
SpendWise
│
├── backend
│   └── src
│       └── main
│           ├── config
│           ├── controller
│           ├── dto
│           ├── entity
│           ├── exception
│           ├── repository
│           ├── security
│           ├── service
│           ├── specification
│           └── util
│
├── frontend
│   └── src
│       ├── api
│       ├── components
│       ├── context
│       ├── hooks
│       ├── layouts
│       ├── pages
│       ├── routes
│       ├── services
│       ├── types
│       ├── App.tsx
│       └── main.tsx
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
└── LICENSE
```

---

# 🏗 Application Architecture

```text
                        User
                          │
                          ▼
                React + TypeScript
                          │
                   React Router
                          │
                          ▼
                    Axios Client
                          │
                  REST API Requests
                          │
                          ▼
              Spring Boot REST API
                          │
            Spring Security + JWT
                          │
                          ▼
                 Controller Layer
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

# 🔐 Authentication Flow

```text
User Login
      │
      ▼
Spring Security
      │
      ▼
Authentication Manager
      │
      ▼
JWT Generated
      │
      ▼
JWT Returned to Frontend
      │
      ▼
Stored in Local Storage
      │
      ▼
Axios Interceptor
      │
      ▼
Authorization Header
      │
      ▼
Protected API Access
```

---

# ☁ Deployment Architecture

```text
                Browser
                   │
                   ▼
          Vercel (Frontend)
                   │
         HTTPS REST API Calls
                   │
                   ▼
          Render (Spring Boot)
                   │
              Spring Data JPA
                   │
                   ▼
           Railway MySQL Database
```

---

# 🔄 Request Flow

```text
User Action
      │
      ▼
React Component
      │
      ▼
Axios API Call
      │
      ▼
Spring Boot Controller
      │
      ▼
Service Layer
      │
      ▼
Repository
      │
      ▼
MySQL
      │
      ▼
JSON Response
      │
      ▼
React UI Update
```

---

# 📦 Backend Modules

| Package | Responsibility |
|----------|----------------|
| config | Application configuration |
| controller | REST APIs |
| dto | Request & Response Objects |
| entity | Database Models |
| repository | Database Access |
| service | Business Logic |
| security | JWT & Spring Security |
| specification | Dynamic Filtering |
| exception | Exception Handling |
| util | Utility Classes |

---

# 🎨 Frontend Modules

| Folder | Responsibility |
|----------|----------------|
| api | Axios Configuration |
| components | Reusable UI Components |
| context | Authentication Context |
| hooks | Custom React Hooks |
| layouts | Shared Layouts |
| pages | Application Pages |
| routes | Protected Routing |
| services | API Services |
| types | TypeScript Models |

---
# 📚 API Documentation

SpendWise exposes RESTful APIs secured using JWT Authentication.

After a successful login, every protected request must include the JWT token in the `Authorization` header.

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## Swagger UI

### Local

```
http://localhost:8081/swagger-ui/index.html
```

### Production

```
https://spendwise-backend-6fq7.onrender.com/swagger-ui/index.html
```

---

# 📡 REST API Endpoints

## 🔐 Authentication

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate user and generate JWT |

---

## 💸 Expenses

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | `/expenses` | Get all expenses |
| GET | `/expenses/{id}` | Get expense by ID |
| POST | `/expenses` | Create expense |
| PUT | `/expenses/{id}` | Update expense |
| DELETE | `/expenses/{id}` | Delete expense |

---

## 📂 Categories

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | `/categories` | Get all categories |
| GET | `/categories/{id}` | Get category by ID |
| POST | `/categories` | Create category |
| PUT | `/categories/{id}` | Update category |
| DELETE | `/categories/{id}` | Delete category |

---

# 🔄 API Workflow

```text
Client Request
      │
      ▼
JWT Validation
      │
      ▼
Spring Security Filter
      │
      ▼
Controller
      │
      ▼
Service Layer
      │
      ▼
Repository
      │
      ▼
Database
      │
      ▼
JSON Response
```

---

# ⚙ Getting Started

## Prerequisites

Before running the project, make sure you have the following installed:

- Java 25
- Maven 3.9+
- Node.js 22+
- npm
- MySQL 8+
- Git

---

# 📥 Clone Repository

```bash
git clone https://github.com/bharathk572/SpendWise.git

cd SpendWise
```

---

# ⚙ Backend Setup

Navigate to the backend directory.

```bash
cd backend
```

Install dependencies.

```bash
mvn clean install
```

Run the application.

```bash
mvn spring-boot:run
```

Backend will be available at

```
http://localhost:8081
```

---

# 💻 Frontend Setup

Navigate to the frontend directory.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run the development server.

```bash
npm run dev
```

Frontend will be available at

```
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend

Configure the following variables inside `application.properties`.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker

spring.datasource.username=YOUR_USERNAME

spring.datasource.password=YOUR_PASSWORD

jwt.secret=YOUR_SECRET_KEY
```

---

## Frontend

Create a `.env` file inside the frontend folder.

```env
VITE_API_URL=http://localhost:8081
```

---

# 🗄 Database Schema

The application stores data using a relational MySQL database.

### Main Entities

- User
- Expense
- Category

### Relationships

```text
User
 │
 ├──────────────┐
 │              │
 ▼              ▼
Expense      Category
```

Each user owns their own expenses and categories.

---

# 🔒 Security

SpendWise uses Spring Security with JWT Authentication.

Security features include:

- BCrypt Password Encryption
- Stateless Authentication
- JWT Token Validation
- Protected REST APIs
- Authorization Filter
- User-specific Data Access

---

# 🧪 Testing the APIs

You can test all endpoints using:

- Swagger UI
- Postman
- Insomnia
- cURL

Example login request:

```http
POST /auth/login
Content-Type: application/json

{
    "email": "user@example.com",
    "password": "password"
}
```

Successful response:

```json
{
    "token": "JWT_TOKEN"
}
```

---

# 🚀 Deployment

## Frontend

Platform

```
Vercel
```

Build Command

```bash
npm run build
```

Output Directory

```
dist
```

---

## Backend

Platform

```
Render
```

Build Command

```bash
mvn clean package
```

Run Command

```bash
java -jar target/*.jar
```

---

## Database

Platform

```
Railway MySQL
```

The backend connects to the hosted MySQL database using environment variables configured on Render.

---
# 🛣 Roadmap

The following features are planned for future releases.

| Feature | Status |
|----------|:------:|
| Budget Planning | ⏳ Planned |
| Monthly Spending Insights | ⏳ Planned |
| Export to CSV | ⏳ Planned |
| Export to PDF | ⏳ Planned |
| Email Reports | ⏳ Planned |
| User Profile Management | ⏳ Planned |
| Recurring Expenses | ⏳ Planned |
| Multi-Currency Support | ⏳ Planned |
| Mobile Application | ⏳ Planned |

---

# 💡 Possible Improvements

Some enhancements that could be added in future versions:

- Interactive spending charts
- Budget tracking and alerts
- Expense receipts upload
- OCR-based bill scanning
- Email verification
- Password reset via email
- Two-Factor Authentication (2FA)
- Dark / Light theme switch
- Multi-language support
- Progressive Web App (PWA)

---

# 🤝 Contributing

Contributions are welcome.

If you'd like to contribute:

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature/your-feature
```

5. Open a Pull Request

---

# 📈 Project Highlights

- Full-stack application built from scratch
- Secure JWT Authentication
- Spring Security integration
- Layered backend architecture
- RESTful API design
- Responsive React frontend
- TypeScript-based development
- MySQL database integration
- Cloud deployment
- Swagger API documentation

---

# 🎯 Learning Outcomes

This project demonstrates practical experience with:

### Backend

- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- REST APIs
- DTO Pattern
- Exception Handling
- JPA Specifications

### Frontend

- React
- TypeScript
- Tailwind CSS
- React Router
- Axios
- Context API
- React Hook Form
- Component-based Architecture

### Database

- MySQL
- Relational Database Design
- Entity Relationships

### DevOps

- Git
- GitHub
- Vercel
- Render
- Railway

---

# 📊 Repository Statistics

```
Frontend      React + TypeScript + Tailwind CSS

Backend       Spring Boot + Spring Security

Database      MySQL

Deployment    Vercel + Render + Railway

Authentication JWT

Architecture  Layered Architecture

API           REST

Documentation Swagger
```

---

# 👨‍💻 Author

## Bharath K

Computer Science and Engineering

SSN College of Engineering

### GitHub

https://github.com/bharathk572


---

# 📄 License

This project is licensed under the MIT License.

See the **LICENSE** file for more information.

---

# ⭐ Show Your Support

If you found this project useful:

- ⭐ Star the repository
- 🍴 Fork the project
- 🛠 Suggest improvements
- 🐞 Report issues

Your support is greatly appreciated!

---

<p align="center">

Made with ❤️ using Spring Boot, React, TypeScript & Tailwind CSS

</p>