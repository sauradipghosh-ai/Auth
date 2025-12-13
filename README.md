# Simple Authentication System (TypeScript)

A simple authentication system built with TypeScript, Express, JWT, and argon2.

## Features

- User registration with password hashing
- User login with JWT token generation
- Protected routes with JWT authentication middleware
- TypeScript for type safety
- In-memory user storage (easily replaceable with database)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your own values:
   ```
   PORT=3000
   JWT_SECRET=your-secret-key
   JWT_EXPIRES_IN=24h
   ```

3. **Run in development mode:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### 1. Register User
**POST** `/api/register`

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "unique-id",
    "email": "user@example.com"
  }
}
```

### 2. Login
**POST** `/api/login`

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "unique-id",
    "email": "user@example.com"
  }
}
```

### 3. Get Profile (Protected)
**GET** `/api/profile`

**Headers:**
```
Authorization: Bearer <your-jwt-token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "unique-id",
    "email": "user@example.com",
    "createdAt": "2025-12-13T00:00:00.000Z"
  }
}
```

## Testing with cURL

### Register:
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Login:
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Profile:
```bash
curl -X GET http://localhost:3000/api/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Project Structure

```
Auth/
├── src/
│   ├── index.ts        # Main application file
│   ├── auth.ts         # Authentication logic
│   ├── middleware.ts   # JWT authentication middleware
│   └── types.ts        # TypeScript type definitions
├── .env.example        # Environment variables template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Security Notes

⚠️ **This is a simple implementation for learning purposes. For production:**
- Use a real database (PostgreSQL, MongoDB, etc.)
- Add rate limiting
- Implement refresh tokens
- Add email verification
- Use HTTPS
- Add input validation and sanitization
- Implement password strength requirements
- Add logging and monitoring
- Use environment-specific configurations
