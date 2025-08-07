// routes.js
import express from "express";
import passport from "passport";
import { body } from "express-validator";
import {
  login,
  logout,
  getUser,
  protectedRoute,
  register,
  getAllUsers,
} from "./controllers/controllers.js";

const router = express.Router();

// Validation middleware
const validateRegistration = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),
];

const validateLogin = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email address"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Authentication routes
router.post("/register", validateRegistration, register);
router.post("/login", validateLogin, login);
router.post("/logout", logout);

// User routes (protected)
router.get("/user", passport.authenticate("jwt", { session: false }), getUser);
router.get(
  "/users",
  passport.authenticate("jwt", { session: false }),
  getAllUsers
);

// Protected route example
router.get(
  "/protected",
  passport.authenticate("jwt", { session: false }),
  protectedRoute
);

// Legacy route for backward compatibility
router.get(
  "/test",
  passport.authenticate("jwt", { session: false }),
  protectedRoute
);

export default router;
