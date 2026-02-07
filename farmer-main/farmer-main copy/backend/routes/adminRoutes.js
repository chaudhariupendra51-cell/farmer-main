import express from 'express';
import {
  getAllFarmers,
  updateFarmer,
  updateFarmerStatus,
  createAdvisory,
  getAllAdvisories,
  updateAdvisory,
  deleteAdvisory,
  createAlert,
  getAllAlerts,
  updateAlert,
  deleteAlert,
  createMarketPrice,
  getAllMarketPrices,
  updateMarketPrice,
  deleteMarketPrice,
  getAllCropListings,
  updateCropListingStatus,
  createScheme,
  getAllSchemes,
  updateScheme,
  deleteScheme,
  getDashboardStats,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply protect and adminOnly middleware to all routes
router.use(protect, adminOnly);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Farmer management
router.get('/farmers', getAllFarmers);
router.put('/farmers/:id', updateFarmer);
router.patch('/farmers/:id/status', updateFarmerStatus);

// Crop Advisory management
router.post('/advisories', createAdvisory);
router.get('/advisories', getAllAdvisories);
router.put('/advisories/:id', updateAdvisory);
router.delete('/advisories/:id', deleteAdvisory);

// Weather & Pest Alerts
router.post('/alerts', createAlert);
router.get('/alerts', getAllAlerts);
router.put('/alerts/:id', updateAlert);
router.delete('/alerts/:id', deleteAlert);

// Market Prices
router.post('/market-prices', createMarketPrice);
router.get('/market-prices', getAllMarketPrices);
router.put('/market-prices/:id', updateMarketPrice);
router.delete('/market-prices/:id', deleteMarketPrice);

// Crop Listing Approval
router.get('/crop-listings', getAllCropListings);
router.patch('/crop-listings/:id/status', updateCropListingStatus);

// Government Schemes
router.post('/schemes', createScheme);
router.get('/schemes', getAllSchemes);
router.put('/schemes/:id', updateScheme);
router.delete('/schemes/:id', deleteScheme);

export default router;
