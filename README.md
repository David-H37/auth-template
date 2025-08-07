# Express React Authentication System

A comprehensive user authentication system built with Express.js backend and React.js frontend, featuring secure JWT-based authentication, user registration, and protected routes.

## 🚀 Features

- **User Registration & Login**: Secure user authentication with email/password
- **JWT Token Management**: Stateless authentication with JSON Web Tokens
- **Password Security**: Bcrypt hashing for secure password storage
- **Protected Routes**: Client and server-side route protection
- **Redux State Management**: Centralized state management for authentication
- **Modern UI/UX**: Clean, responsive design with CSS styling
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Error Handling**: Comprehensive error handling and validation
- **Environment Configuration**: Environment-based configuration management

## 🛠️ Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **JWT** - JSON Web Token authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Passport.js** - Authentication middleware

### Frontend

- **React.js** - User interface library
- **Redux** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## 🚀 Quick Start

From the root directory:

```bash
# Install dependencies for both backend and frontend
npm install

# Start both services concurrently
npm run dev
```

### Run Services Separately

#### Backend Setup

```bash
cd express-backend
npm install
npm start
```

The backend will run on `http://localhost:4000`

#### Frontend Setup

```bash
cd react-frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `express-backend` directory:

```env
PORT=4000
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

### Default Test Account

For testing purposes, you can use:

- **Email**: `hello@hello.com`
- **Password**: `password123`

## 📁 Project Structure

```
auth-template/
├── express-backend/          # Backend API server
│   ├── controllers/          # Route controllers
│   ├── middlewares/          # Custom middleware
│   ├── routes.js            # API routes
│   ├── server.js            # Server entry point
│   └── package.json         # Backend dependencies
├── react-frontend/          # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── store/          # Redux store configuration
│   │   └── styles/         # CSS stylesheets
│   └── package.json        # Frontend dependencies
└── README.md               # Project documentation
```

## 🔐 API Endpoints

### Authentication

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/user` - Get current user data
- `GET /api/protected` - Protected route example

### Request/Response Format

#### Login Request

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Login Response

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 🛡️ Security Features

- **JWT Token Authentication**: Secure, stateless authentication
- **Password Hashing**: Bcrypt for secure password storage
- **CORS Protection**: Configured for secure cross-origin requests
- **Input Validation**: Server-side validation for all inputs
- **Protected Routes**: Middleware-based route protection

## 🎨 Frontend Features

- **Responsive Design**: Mobile-friendly interface
- **Form Validation**: Client-side input validation
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during API calls
- **Route Protection**: Automatic redirect for unauthenticated users

## 🧪 Testing

### Backend Testing

```bash
cd express-backend
npm test
```

### Frontend Testing

```bash
cd react-frontend
npm test
```

## 📦 Available Scripts

### Root Directory

- `npm install` - Install all dependencies
- `npm run dev` - Start both backend and frontend
- `npm run build` - Build frontend for production

### Backend

- `npm start` - Start development server
- `npm run dev` - Start with nodemon (auto-restart)
- `npm test` - Run tests

### Frontend

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/David-H37/auth-template/issues) page
2. Create a new issue with detailed information
3. Include your Node.js version and operating system

## 🔄 Updates

- **v2.0.0**: Added user registration, enhanced error handling, improved UI
- **v1.0.0**: Initial release with basic authentication

---

**Happy Coding! 🚀**
