# 💰 SpendWise

<p align="center">

![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.7-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens)

![GitHub last commit](https://img.shields.io/github/last-commit/bharathk572/SpendWise)
![GitHub repo size](https://img.shields.io/github/repo-size/bharathk572/SpendWise)
![GitHub stars](https://img.shields.io/github/stars/bharathk572/SpendWise?style=social)

</p>

<p align="center">

A modern full-stack Expense Tracker built using **Spring Boot**, **React**, **TypeScript**, **Tailwind CSS**, and **MySQL**.

Securely manage expenses, organize categories, and monitor your spending through an intuitive dashboard powered by JWT Authentication.

</p>

---

# 🌐 Live Demo

| Service | URL |
|----------|-----|
| Frontend | https://spend-wise-sooty-nine.vercel.app |
| Backend API | https://spendwise-backend-6fq7.onrender.com |
| Swagger API | https://spendwise-backend-6fq7.onrender.com/swagger-ui/index.html |

---

# 🚀 Project Status

**Status:** ✅ Completed & Deployed

Current Features

- JWT Authentication
- Expense CRUD
- Category CRUD
- Dashboard Analytics
- Search
- Filtering
- Sorting
- Pagination
- Responsive UI
- Swagger Documentation
- Cloud Deployment

---

# 📑 Table of Contents

- Overview
- Features
- Tech Stack
- Deployment
- Project Structure
- Architecture
- Screenshots
- API Documentation
- API Endpoints
- Installation
- Environment Variables
- Deployment Architecture
- Future Enhancements
- Author
- License

---

# 📖 Overview

SpendWise is a full-stack expense tracking application that enables users to securely manage their personal finances through a clean and responsive interface.

The application provides

- 🔐 JWT Authentication
- 💸 User-specific Expense Management
- 📂 User-specific Categories
- 📊 Dashboard Analytics
- 🔍 Search & Filtering
- ↕ Sorting
- 📄 Pagination
- 📱 Responsive Design
- 🌐 RESTful APIs

The backend follows a layered Spring Boot architecture while the frontend uses reusable React components and Context API for state management.

---

# ✨ Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- BCrypt Password Encryption
- Protected Routes

---

## Expense Management

- Add Expense
- Update Expense
- Delete Expense
- Search Expenses
- Filter by Category
- Sort by Amount
- Sort by Date
- Pagination

---

## Category Management

- Add Category
- Update Category
- Delete Category
- User-specific Categories

---

## Dashboard

- Total Expenses
- Monthly Expenses
- Transaction Count
- Category Count
- Charts
- Recent Expenses

---

## Additional Features

- DTO Pattern
- Spring Security
- Global Exception Handling
- JPA Specifications
- Axios Interceptors
- Responsive Design
- Toast Notifications
- Swagger Documentation

---

# 📊 Feature Status

| Feature | Status |
|----------|:------:|
| JWT Authentication | ✅ |
| Expense CRUD | ✅ |
| Category CRUD | ✅ |
| Dashboard | ✅ |
| Search | ✅ |
| Filtering | ✅ |
| Sorting | ✅ |
| Pagination | ✅ |
| Charts | ✅ |
| Swagger | ✅ |
| Deployment | ✅ |

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router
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

## Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | Railway |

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
├── backend
├── frontend
├── README.md
└── LICENSE
```

---

# 🏗 Application Architecture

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

# ☁ Deployment Architecture

```text
               Vercel
                  │
                  ▼
         React + TypeScript
                  │
             HTTPS REST API
                  │
                  ▼
               Render
          Spring Boot API
                  │
                  ▼
             Railway MySQL
```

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

# 📚 API Documentation

### Local

```
http://localhost:8081/swagger-ui/index.html
```

### Production

```
https://spendwise-backend-6fq7.onrender.com/swagger-ui/index.html
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|----------|----------|
| POST | /auth/register |
| POST | /auth/login |

---

## Expenses

| Method | Endpoint |
|----------|----------|
| GET | /expenses |
| POST | /expenses |
| PUT | /expenses/{id} |
| DELETE | /expenses/{id} |

---

## Categories

| Method | Endpoint |
|----------|----------|
| GET | /categories |
| POST | /categories |
| PUT | /categories/{id} |
| DELETE | /categories/{id} |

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

Runs at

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

Runs at

```
http://localhost:5173
```

---

# 🔑 Environment Variables

## Backend

```properties
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/expense_tracker
SPRING_DATASOURCE_USERNAME=your_username
SPRING_DATASOURCE_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

---

## Frontend

```env
VITE_API_URL=http://localhost:8081
```

---

# 🚀 Future Enhancements

- Budget Planning
- Export to CSV
- Export to PDF
- Email Reports
- Profile Management
- Multi-Currency Support
- Dark Mode
- Mobile Application
- Monthly Spending Insights

---

# 👨‍💻 Author

**Bharath K**

Computer Science and Engineering

SSN College of Engineering

GitHub

https://github.com/bharathk572

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.