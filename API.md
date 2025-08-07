# API Documentation

## Base URL

```
http://localhost:4000/api
```

## Authentication

All protected endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### 1. User Registration

**POST** `/register`

Register a new user account.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Validation Rules:**

- `name`: Optional, 2-50 characters
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters, must contain uppercase, lowercase, and number

**Response (201 Created):**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 2,
    "email": "john@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response (400 Bad Request):**

```json
{
  "error": "Validation failed",
  "details": [
    {
      "msg": "Please provide a valid email address",
      "param": "email",
      "location": "body"
    }
  ]
}
```

**Error Response (409 Conflict):**

```json
{
  "error": "User with this email already exists"
}
```

### 2. User Login

**POST** `/login`

Authenticate user and receive JWT token.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Validation Rules:**

- `email`: Required, valid email format
- `password`: Required, non-empty

**Response (200 OK):**

```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response (401 Unauthorized):**

```json
{
  "error": "Invalid email or password"
}
```

### 3. User Logout

**POST** `/logout`

Logout user (client-side token removal).

**Headers:**

```
Authorization: Bearer <jwt-token>
```

**Response (200 OK):**

```json
{
  "message": "Logout successful",
  "timestamp": "2024-01-15T10:35:00.000Z"
}
```

### 4. Get Current User

**GET** `/user`

Get current authenticated user's information.

**Headers:**

```
Authorization: Bearer <jwt-token>
```

**Response (200 OK):**

```json
{
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-15T10:30:00.000Z"
  },
  "timestamp": "2024-01-15T10:35:00.000Z"
}
```

**Error Response (401 Unauthorized):**

```json
{
  "error": "Unauthorized"
}
```

### 5. Get All Users

**GET** `/users`

Get list of all users (for demonstration purposes).

**Headers:**

```
Authorization: Bearer <jwt-token>
```

**Response (200 OK):**

```json
{
  "users": [
    {
      "id": 1,
      "email": "john@example.com",
      "name": "John Doe",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": 2,
      "email": "jane@example.com",
      "name": "Jane Smith",
      "createdAt": "2024-01-15T11:00:00.000Z"
    }
  ],
  "count": 2,
  "timestamp": "2024-01-15T10:35:00.000Z"
}
```

### 6. Protected Route Example

**GET** `/protected`

Example of a protected endpoint.

**Headers:**

```
Authorization: Bearer <jwt-token>
```

**Response (200 OK):**

```json
{
  "message": "This is a protected endpoint",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe"
  },
  "timestamp": "2024-01-15T10:35:00.000Z"
}
```

### 7. Legacy Test Endpoint

**GET** `/test`

Legacy protected endpoint for backward compatibility.

**Headers:**

```
Authorization: Bearer <jwt-token>
```

**Response (200 OK):**

```json
{
  "message": "This is a protected endpoint",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe"
  },
  "timestamp": "2024-01-15T10:35:00.000Z"
}
```

## Health Check

### Server Health

**GET** `/health`

Check server status.

**Response (200 OK):**

```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:35:00.000Z",
  "uptime": 1234.567
}
```

## Error Responses

### Common Error Formats

**400 Bad Request (Validation Error):**

```json
{
  "error": "Validation failed",
  "details": [
    {
      "msg": "Error message",
      "param": "field_name",
      "location": "body"
    }
  ]
}
```

**401 Unauthorized:**

```json
{
  "error": "Unauthorized"
}
```

**404 Not Found:**

```json
{
  "error": "Route not found",
  "path": "/api/nonexistent"
}
```

**500 Internal Server Error:**

```json
{
  "error": "Internal server error"
}
```

## Rate Limiting

The API implements rate limiting:

- **Window**: 15 minutes
- **Limit**: 100 requests per IP address
- **Headers**: Rate limit information is included in response headers

## Security Features

1. **JWT Authentication**: Stateless token-based authentication
2. **Password Hashing**: Bcrypt with salt rounds of 12
3. **Input Validation**: Comprehensive server-side validation
4. **CORS Protection**: Configured for secure cross-origin requests
5. **Rate Limiting**: Protection against abuse
6. **Helmet**: Security headers
7. **Environment Variables**: Sensitive data stored in environment variables

## Testing

### Demo Account

For testing purposes, you can use the following demo account:

- **Email**: `hello@hello.com`
- **Password**: `password123`

### Testing with cURL

**Register a new user:**

```bash
curl -X POST http://localhost:4000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

**Login:**

```bash
curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

**Access protected route:**

```bash
curl -X GET http://localhost:4000/api/user \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Environment Variables

Create a `.env` file in the `express-backend` directory:

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=1h

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=combined
```

## Notes

- All timestamps are in ISO 8601 format
- JWT tokens expire after 1 hour by default
- Passwords are never returned in API responses
- The API uses mock data storage (in production, use a real database)
- CORS is configured to allow requests from `http://localhost:3000`
