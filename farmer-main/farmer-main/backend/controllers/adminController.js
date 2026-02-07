import Farmer from '../models/Farmer.js';
import CropAdvisory from '../models/CropAdvisory.js';
import WeatherAlert from '../models/WeatherAlert.js';
import MarketPrice from '../models/MarketPrice.js';
import CropListing from '../models/CropListing.js';
import GovernmentScheme from '../models/GovernmentScheme.js';

// ========== FARMER MANAGEMENT ==========

// @desc    Get all farmers
// @route   GET /api/admin/farmers
// @access  Private/Admin
export const getAllFarmers = async (req, res) => {
  try {
    const farmers = await Farmer.find({}).select('-password');
    res.json({
      count: farmers.length,
      farmers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update farmer details
// @route   PUT /api/admin/farmers/:id
// @access  Private/Admin
export const updateFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);

    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    const updatedFarmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    res.json(updatedFarmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update farmer status
// @route   PATCH /api/admin/farmers/:id/status
// @access  Private/Admin
export const updateFarmerStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['active', 'inactive', 'suspended'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const farmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select('-password');

    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    res.json(farmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== CROP ADVISORY MANAGEMENT ==========

// @desc    Create crop advisory
// @route   POST /api/admin/advisories
// @access  Private/Admin
export const createAdvisory = async (req, res) => {
  try {
    const advisory = await CropAdvisory.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(advisory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all advisories
// @route   GET /api/admin/advisories
// @access  Private/Admin
export const getAllAdvisories = async (req, res) => {
  try {
    const advisories = await CropAdvisory.find({}).populate(
      'createdBy',
      'name email'
    );
    res.json({
      count: advisories.length,
      advisories,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update advisory
// @route   PUT /api/admin/advisories/:id
// @access  Private/Admin
export const updateAdvisory = async (req, res) => {
  try {
    const advisory = await CropAdvisory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!advisory) {
      return res.status(404).json({ message: 'Advisory not found' });
    }

    res.json(advisory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete advisory
// @route   DELETE /api/admin/advisories/:id
// @access  Private/Admin
export const deleteAdvisory = async (req, res) => {
  try {
    const advisory = await CropAdvisory.findByIdAndDelete(req.params.id);

    if (!advisory) {
      return res.status(404).json({ message: 'Advisory not found' });
    }

    res.json({ message: 'Advisory deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== WEATHER & PEST ALERTS ==========

// @desc    Create alert
// @route   POST /api/admin/alerts
// @access  Private/Admin
export const createAlert = async (req, res) => {
  try {
    const alert = await WeatherAlert.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all alerts
// @route   GET /api/admin/alerts
// @access  Private/Admin
export const getAllAlerts = async (req, res) => {
  try {
    const alerts = await WeatherAlert.find({}).populate(
      'createdBy',
      'name email'
    );
    res.json({
      count: alerts.length,
      alerts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update alert
// @route   PUT /api/admin/alerts/:id
// @access  Private/Admin
export const updateAlert = async (req, res) => {
  try {
    const alert = await WeatherAlert.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    res.json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete alert
// @route   DELETE /api/admin/alerts/:id
// @access  Private/Admin
export const deleteAlert = async (req, res) => {
  try {
    const alert = await WeatherAlert.findByIdAndDelete(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    res.json({ message: 'Alert deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== MARKET PRICE MANAGEMENT ==========

// @desc    Create market price
// @route   POST /api/admin/market-prices
// @access  Private/Admin
export const createMarketPrice = async (req, res) => {
  try {
    const price = await MarketPrice.create({
      ...req.body,
      updatedBy: req.user._id,
    });

    res.status(201).json(price);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all market prices
// @route   GET /api/admin/market-prices
// @access  Private/Admin
export const getAllMarketPrices = async (req, res) => {
  try {
    const prices = await MarketPrice.find({}).populate(
      'updatedBy',
      'name email'
    );
    res.json({
      count: prices.length,
      prices,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update market price
// @route   PUT /api/admin/market-prices/:id
// @access  Private/Admin
export const updateMarketPrice = async (req, res) => {
  try {
    const price = await MarketPrice.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedBy: req.user._id },
      { new: true, runValidators: true }
    );

    if (!price) {
      return res.status(404).json({ message: 'Market price not found' });
    }

    res.json(price);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete market price
// @route   DELETE /api/admin/market-prices/:id
// @access  Private/Admin
export const deleteMarketPrice = async (req, res) => {
  try {
    const price = await MarketPrice.findByIdAndDelete(req.params.id);

    if (!price) {
      return res.status(404).json({ message: 'Market price not found' });
    }

    res.json({ message: 'Market price deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== CROP LISTING APPROVAL ==========

// @desc    Get all crop listings
// @route   GET /api/admin/crop-listings
// @access  Private/Admin
export const getAllCropListings = async (req, res) => {
  try {
    const listings = await CropListing.find({})
      .populate('farmer', 'name mobile location')
      .populate('approvedBy', 'name email');

    res.json({
      count: listings.length,
      listings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve/Reject crop listing
// @route   PATCH /api/admin/crop-listings/:id/status
// @access  Private/Admin
export const updateCropListingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const listing = await CropListing.findByIdAndUpdate(
      req.params.id,
      { status, approvedBy: req.user._id },
      { new: true }
    ).populate('farmer', 'name mobile location');

    if (!listing) {
      return res.status(404).json({ message: 'Crop listing not found' });
    }

    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== GOVERNMENT SCHEMES ==========

// @desc    Create government scheme
// @route   POST /api/admin/schemes
// @access  Private/Admin
export const createScheme = async (req, res) => {
  try {
    const scheme = await GovernmentScheme.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all schemes
// @route   GET /api/admin/schemes
// @access  Private/Admin
export const getAllSchemes = async (req, res) => {
  try {
    const schemes = await GovernmentScheme.find({}).populate(
      'createdBy',
      'name email'
    );
    res.json({
      count: schemes.length,
      schemes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update scheme
// @route   PUT /api/admin/schemes/:id
// @access  Private/Admin
export const updateScheme = async (req, res) => {
  try {
    const scheme = await GovernmentScheme.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete scheme
// @route   DELETE /api/admin/schemes/:id
// @access  Private/Admin
export const deleteScheme = async (req, res) => {
  try {
    const scheme = await GovernmentScheme.findByIdAndDelete(req.params.id);

    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    res.json({ message: 'Scheme deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== DASHBOARD STATS ==========

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalFarmers = await Farmer.countDocuments();
    const activeFarmers = await Farmer.countDocuments({ status: 'active' });

    const activeCrops = await Farmer.aggregate([
      { $unwind: '$crops' },
      { $group: { _id: '$crops' } },
      { $count: 'total' },
    ]);

    const activeAlerts = await WeatherAlert.countDocuments({
      isActive: true,
      validUntil: { $gte: new Date() },
    });

    const marketListings = await MarketPrice.countDocuments({ isActive: true });

    const activeSchemes = await GovernmentScheme.countDocuments({
      isActive: true,
    });

    const pendingListings = await CropListing.countDocuments({
      status: 'pending',
    });

    res.json({
      totalFarmers,
      activeFarmers,
      activeCrops: activeCrops.length > 0 ? activeCrops[0].total : 0,
      activeAlerts,
      marketListings,
      activeSchemes,
      pendingListings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
