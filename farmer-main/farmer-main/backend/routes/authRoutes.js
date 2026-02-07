import express from 'express';
import {
  registerAdmin,
  loginAdmin,
  registerFarmer,
  loginFarmer,
  getMe,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin routes
router.post('/admin/register', registerAdmin);
router.post('/admin/login', loginAdmin);

// Farmer routes
router.post('/farmer/register', registerFarmer);
router.post('/farmer/login', loginFarmer);

// Get current user
router.get('/me', protect, getMe);

export default router;
