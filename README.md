# Book Store API

## About the Project / Loyiha haqida

This project is a backend REST API for a Book Store system built with Node.js, Express, and MongoDB.  
Users can register, verify their email using OTP, log in, browse books, and create orders.

Ushbu loyiha Node.js, Express va MongoDB yordamida qurilgan Book Store backend REST API hisoblanadi.  
Foydalanuvchilar ro'yxatdan o'tishi, OTP orqali email tasdiqlashi, tizimga kirishi, kitoblarni ko'rishi va buyurtma berishi mumkin.

---

# Features / Imkoniyatlar

- User Registration  
  Foydalanuvchi ro‘yxatdan o'tishi  

- OTP Email Verification  
  OTP orqali email tasdiqlash  

- Login with JWT  
  JWT orqali tizimga kirish  

- Role-based Authentication (ADMIN / USER)  
  Role asosidagi autentifikatsiya (ADMIN / USER)  

- Book CRUD  
  Kitoblar ustida CRUD amallari  

- Order Creation  
  Buyurtma yaratish  

- Order Cancellation  
  Buyurtmani bekor qilish  

- Stock Management  
  Stock boshqaruvi  

- Validation with Zod  
  Zod orqali validation  

---

# Technologies / Texnologiyalar

- Node.js
- Express.js
- MongoDB + Mongoose
- Zod
- JWT Authentication
- Bcrypt
- Nodemailer

---

# Environment Variables / Muhit o'zgaruvchilari

Create `.env` file in root directory:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

BCRYPT_SALT_ROUNDS=10

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

---

# Installation / O'rnatish

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Server runs on:

```bash
http://localhost:3000
```

---

# Authentication Flow / Autentifikatsiya jarayoni

1. User registers  
   Foydalanuvchi ro'yxatdan o'tadi  

2. OTP is sent to email  
   OTP emailga yuboriladi  

3. User verifies OTP  
   Foydalanuvchi OTP ni tasdiqlaydi  

4. User logs in  
   Foydalanuvchi tizimga kiradi  

5. JWT token is generated  
   JWT token yaratiladi  

6. Protected routes use Bearer Token  
   Himoyalangan routelar Bearer Token orqali ishlaydi  

---

# API Endpoints

## Authentication API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/verify-otp` | Verify OTP |
| POST | `/api/auth/login` | Login user |

---

## Books API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Create new book (ADMIN) |
| PUT | `/api/books/:id` | Update book (ADMIN) |
| DELETE | `/api/books/:id` | Delete book (ADMIN) |

---

## Orders API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/my/:userId` | Get user orders |
| PATCH | `/api/orders/:id/cancel` | Cancel order |

---

# Request Examples

## Register

POST `/api/auth/register`

```json
{
  "fullName": "Davron Jurayev",
  "email": "davron@gmail.com",
  "password": "123456"
}
```

---

## Verify OTP

POST `/api/auth/verify-otp`

```json
{
  "email": "davron@gmail.com",
  "otp": "123456"
}
```

---

## Login

POST `/api/auth/login`

```json
{
  "email": "davron@gmail.com",
  "password": "123456"
}
```

---

## Create Book

POST `/api/books`

```json
{
  "title": "Twilight",
  "author": "Stephenie Meyer",
  "description": "Vampir va oddiy qiz o'rtasidagi sirli hamda romantik sevgi hikoyasi.",
  "price": 75000,
  "stock": 15,
  "category": "Fantasy"
}
```

---

## Create Order

POST `/api/orders`

```json
{
  "bookId": "BOOK_ID",
  "quantity": 1
}
```

---

# Business Logic / Biznes qoidalari

- Only verified users can login  
  Faqat tasdiqlangan foydalanuvchilar tizimga kira oladi  

- JWT authentication is used  
  JWT autentifikatsiyasi ishlatilgan  

- ADMIN can manage books  
  ADMIN kitoblarni boshqarishi mumkin  

- USER can create orders  
  USER buyurtma yaratishi mumkin  

- Stock decreases after ordering  
  Buyurtma berilganda stock kamayadi  

- Stock restores after cancellation  
  Buyurtma bekor qilinganda stock qayta tiklanadi  

- One user can have one active order per book  
  Bir foydalanuvchi bitta kitob uchun faqat bitta aktiv buyurtmaga ega bo'lishi mumkin  
---

# Screenshots

## Authentication

### Register User

![Register](screenshots/auth/01_register_success.png)

---

### OTP Email

![OTP Email](screenshots/auth/02_email_otp_received.png)

---

### Verify OTP

![Verify OTP](screenshots/auth/03_verify_otp_success.png)

---

### USER Login

![User Login](screenshots/auth/04_user_login_success.png)

---

### ADMIN Login

![Admin Login](screenshots/auth/05_admin_login_success.png)

---

## Books

### Authorization Header

![Authorization](screenshots/books/06_authorization_header.png)

---

### Create Book

![Create Book](screenshots/books/07_create_book_success.png)

---

## Orders

### Create Order

![Create Order](screenshots/orders/08_create_order_success.png)

---

# Error Handling

| Status Code | Description |
|---|---|
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |

---

# Author

Davron Jurayev