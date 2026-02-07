import express from 'express';
import {
  getFarmerProfile,
  updateFarmerProfile,
  getDashboard,
  getCropAdvisories,
  getWeatherAlerts,
  getWeatherForecast,
  getMarketPrices,
  createCropListing,
  getMyCropListings,
  updateCropListing,
  deleteCropListing,
  getGovernmentSchemes,
  checkSchemeEligibility,
} from '../controllers/farmerController.js';
import { protect, farmerOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply protect and farmerOnly middleware to all routes
router.use(protect, farmerOnly);

// Profile
router.get('/profile', getFarmerProfile);
router.put('/profile', updateFarmerProfile);

// Dashboard
router.get('/dashboard', getDashboard);

// Crop Advisories
router.get('/advisories', getCropAdvisories);

// Weather & Alerts
router.get('/alerts', getWeatherAlerts);
router.get('/weather', getWeatherForecast);

// Market Prices
router.get('/market-prices', getMarketPrices);

// Crop Selling
router.post('/crop-listings', createCropListing);
router.get('/crop-listings', getMyCropListings);
router.put('/crop-listings/:id', updateCropListing);
router.delete('/crop-listings/:id', deleteCropListing);

// Government Schemes
router.get('/schemes', getGovernmentSchemes);
router.post('/schemes/check-eligibility', checkSchemeEligibility);

export default router;
