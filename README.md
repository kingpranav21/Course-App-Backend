# Course App Backend

A backend API for a course-selling platform built with **Node.js**, **Express**, and **MongoDB**. This backend allows **users** to sign up, sign in, view purchased courses, and allows **admins** to manage courses. JWT-based authentication ensures secure access to protected routes.

---

## Table of Contents

* [Technologies Used](#technologies-used)
* [Project Setup](#project-setup)
* [Environment Variables](#environment-variables)
* [Database Models](#database-models)
* [API Endpoints](#api-endpoints)
* [Authentication](#authentication)
* [Running the Project](#running-the-project)

---

## Technologies Used

* **Node.js** & **Express** – server and routing
* **MongoDB** & **Mongoose** – database and ORM
* **JWT (JSON Web Tokens)** – authentication
* **bcrypt** – password hashing
* **Zod** – input validation
* **dotenv** – environment variable management

---

## Project Setup

1. Clone the repository:

```bash
git clone <repository_url>
cd course-app-backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```env
MONGO_URI=<your_mongodb_connection_string>
JWT_USER_SECRET=<your_user_jwt_secret>
JWT_ADMIN_SECRET=<your_admin_jwt_secret>
```

4. Start the server:

```bash
npm run dev   # for development with nodemon
npm start     # for production
```

The server will start on **port 3000**.

---

## Database Models

### UserModel

| Field      | Type   | Notes               |
| ---------- | ------ | ------------------- |
| firstName  | String | Required            |
| secondName | String | Required            |
| email      | String | Unique              |
| password   | String | Hashed using bcrypt |

### AdminModel

| Field      | Type   | Notes               |
| ---------- | ------ | ------------------- |
| firstName  | String | Required            |
| secondName | String | Required            |
| email      | String | Unique              |
| password   | String | Hashed using bcrypt |

### CourseModel

| Field       | Type     | Notes              |
| ----------- | -------- | ------------------ |
| title       | String   | Course title       |
| description | String   | Course description |
| imageUrl    | String   | Course image URL   |
| price       | Number   | Course price       |
| creatorId   | ObjectId | Admin who created  |

### PurchaseModel

| Field    | Type     | Notes              |
| -------- | -------- | ------------------ |
| userId   | ObjectId | User who purchased |
| courseId | ObjectId | Purchased course   |

---

## API Endpoints

### User Routes (`/user`)

* **POST /signUp** – Register a new user
* **POST /signIn** – Login an existing user
* **GET /purchases** – Get all purchased courses (requires user auth)

### Admin Routes (`/admin`)

* **POST /SignUp** – Register a new admin
* **POST /signIn** – Login an admin
* **POST /createCourse** – Create a new course (requires admin auth)
* **PUT /updateCourse** – Update a course (requires admin auth)
* **GET /courses/bulk** – Get all courses created by admin

### Course Routes (`/course`)

* **GET /preview** – Preview all courses
* **GET /purchase** – Purchase a course (requires user auth)

---

## Authentication

* **JWT-based authentication** for users and admins
* Protected routes require an **Authorization header**:

```http
Authorization: <JWT_TOKEN>
```

* Passwords are hashed with **bcrypt** for security

---

## Notes

* Validation is done using **Zod** for both sign-up and sign-in inputs.
* Admin and user routes are separated for clarity and security.
* You can extend this backend to include file uploads for course images and implement payment gateways for course purchases.

---

## License

This project is **MIT licensed**.
