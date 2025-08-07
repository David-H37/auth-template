// controllers.js
import { jwt, bcrypt, JWT_SECRET_KEY } from "../middlewares/middlewares.js";
import { validationResult } from "express-validator";

// Mock user database (in production, use a real database)
const users = [
  {
    id: 1,
    email: "hello@hello.com",
    password: "$2b$10$/qyCbk4xtySo4CZQIfwpbunxo1oNQ3.SBdd5uU1YgfhRoIVnDagcm",
    name: "Test User",
    createdAt: new Date("2023-01-01"),
  },
];

// Helper function to generate user ID
const generateUserId = () => {
  return Math.max(...users.map((u) => u.id), 0) + 1;
};

// User registration
export const register = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: "Validation failed",
        details: errors.array(),
      });
    }

    const { email, password, name } = req.body;

    // Check if user already exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(409).json({
        error: "User with this email already exists",
      });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = {
      id: generateUserId(),
      email,
      password: hashedPassword,
      name: name || "User",
      createdAt: new Date(),
    };

    users.push(newUser);

    // Generate JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    // Return user data (without password) and token
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      message: "User registered successfully",
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      error: "Internal server error during registration",
    });
  }
};

// User login
export const login = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: "Validation failed",
        details: errors.array(),
      });
    }

    const { email, password } = req.body;

    // Find the user in the database
    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    // Check if the provided password matches the stored hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    // Return user data (without password) and token
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      message: "Login successful",
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      error: "Internal server error during login",
    });
  }
};

// User logout
export const logout = (req, res) => {
  try {
    // In a real application, you might want to:
    // 1. Add the token to a blacklist
    // 2. Clear any server-side sessions
    // 3. Log the logout event

    res.json({
      message: "Logout successful",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      error: "Internal server error during logout",
    });
  }
};

// Get current user data
export const getUser = (req, res) => {
  try {
    // The user data is attached to req.user by the JWT middleware
    const { password, ...userWithoutPassword } = req.user;

    res.json({
      user: userWithoutPassword,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({
      error: "Internal server error while fetching user data",
    });
  }
};

// Protected route example
export const protectedRoute = (req, res) => {
  try {
    res.json({
      message: "This is a protected endpoint",
      user: req.user,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Protected route error:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

// Get all users (admin only - for demonstration)
export const getAllUsers = (req, res) => {
  try {
    const usersWithoutPasswords = users.map((user) => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    res.json({
      users: usersWithoutPasswords,
      count: usersWithoutPasswords.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({
      error: "Internal server error while fetching users",
    });
  }
};
