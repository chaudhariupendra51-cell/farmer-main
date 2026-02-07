import Admin from '../models/Admin.js';
import Farmer from '../models/Farmer.js';
import { generateTokens } from '../utils/generateToken.js';

// @desc    Register Admin
// @route   POST /api/auth/admin/register
// @access  Public
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if admin exists
    const adminExists = await Admin.findOne({ email });

    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    // Create admin
    const admin = await Admin.create({
      name,
      email,
      password,
    });

    if (admin) {
      const { accessToken, refreshToken } = generateTokens(admin._id, 'admin');

      res.status(201).json({
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        accessToken,
        refreshToken,
      });
    } else {
      res.status(400).json({ message: 'Invalid admin data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login Admin
// @route   POST /api/auth/admin/login
// @access  Public
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for admin email
    const admin = await Admin.findOne({ email }).select('+password');

    if (admin && (await admin.comparePassword(password))) {
      const { accessToken, refreshToken } = generateTokens(admin._id, 'admin');

      res.json({
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        accessToken,
        refreshToken,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register Farmer
// @route   POST /api/auth/farmer/register
// @access  Public
export const registerFarmer = async (req, res) => {
  try {
    const { name, mobile, password, location, preferredLanguage, crops } =
      req.body;

    // Check if farmer exists
    const farmerExists = await Farmer.findOne({ mobile });

    if (farmerExists) {
      return res.status(400).json({ message: 'Farmer already exists' });
    }

    // Create farmer
    const farmer = await Farmer.create({
      name,
      mobile,
      password,
      location,
      preferredLanguage: preferredLanguage || 'en',
      crops: crops || [],
    });

    if (farmer) {
      const { accessToken, refreshToken } = generateTokens(
        farmer._id,
        'farmer'
      );

      res.status(201).json({
        _id: farmer._id,
        name: farmer.name,
        mobile: farmer.mobile,
        location: farmer.location,
        preferredLanguage: farmer.preferredLanguage,
        crops: farmer.crops,
        role: farmer.role,
        accessToken,
        refreshToken,
      });
    } else {
      res.status(400).json({ message: 'Invalid farmer data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login Farmer
// @route   POST /api/auth/farmer/login
// @access  Public
export const loginFarmer = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    // Check for farmer mobile
    const farmer = await Farmer.findOne({ mobile }).select('+password');

    if (farmer && (await farmer.comparePassword(password))) {
      const { accessToken, refreshToken } = generateTokens(
        farmer._id,
        'farmer'
      );

      res.json({
        _id: farmer._id,
        name: farmer.name,
        mobile: farmer.mobile,
        location: farmer.location,
        preferredLanguage: farmer.preferredLanguage,
        crops: farmer.crops,
        role: farmer.role,
        status: farmer.status,
        accessToken,
        refreshToken,
      });
    } else {
      res.status(401).json({ message: 'Invalid mobile or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
