import CropAdvisory from '../models/CropAdvisory.js';
import WeatherAlert from '../models/WeatherAlert.js';
import MarketPrice from '../models/MarketPrice.js';
import CropListing from '../models/CropListing.js';
import GovernmentScheme from '../models/GovernmentScheme.js';
import Farmer from '../models/Farmer.js';

// Helper function to get multilingual field
const getMultilingualField = (field, language) => {
  return field[language] || field['en'] || '';
};

// ========== FARMER PROFILE ==========

// @desc    Get farmer profile
// @route   GET /api/farmer/profile
// @access  Private/Farmer
export const getFarmerProfile = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id).select('-password');
    res.json(farmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update farmer profile
// @route   PUT /api/farmer/profile
// @access  Private/Farmer
export const updateFarmerProfile = async (req, res) => {
  try {
    const { name, location, preferredLanguage, crops } = req.body;

    const farmer = await Farmer.findByIdAndUpdate(
      req.user._id,
      { name, location, preferredLanguage, crops },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(farmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== DASHBOARD ==========

// @desc    Get farmer dashboard
// @route   GET /api/farmer/dashboard
// @access  Private/Farmer
export const getDashboard = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id);
    const language = farmer.preferredLanguage || 'en';

    // Get active advisories for farmer's crops
    const advisories = await CropAdvisory.find({
      crop: { $in: farmer.crops },
      isActive: true,
    }).limit(5);

    // Get active alerts for farmer's region
    const alerts = await WeatherAlert.find({
      region: farmer.location,
      isActive: true,
      validUntil: { $gte: new Date() },
    }).limit(5);

    // Get market prices for farmer's crops
    const marketPrices = await MarketPrice.find({
      crop: { $in: farmer.crops },
      isActive: true,
    }).limit(10);

    // Get farmer's crop listings
    const myListings = await CropListing.find({
      farmer: req.user._id,
    }).limit(5);

    // Get active schemes
    const schemes = await GovernmentScheme.find({
      isActive: true,
    }).limit(5);

    // Transform data to preferred language
    const transformedAlerts = alerts.map((alert) => ({
      _id: alert._id,
      region: alert.region,
      alertType: alert.alertType,
      severity: alert.severity,
      title: getMultilingualField(alert.title, language),
      description: getMultilingualField(alert.description, language),
      validFrom: alert.validFrom,
      validUntil: alert.validUntil,
      affectedCrops: alert.affectedCrops,
    }));

    const transformedSchemes = schemes.map((scheme) => ({
      _id: scheme._id,
      name: getMultilingualField(scheme.name, language),
      description: getMultilingualField(scheme.description, language),
      schemeType: scheme.schemeType,
      applicationLink: scheme.applicationLink,
    }));

    res.json({
      farmer: {
        name: farmer.name,
        location: farmer.location,
        crops: farmer.crops,
      },
      advisories,
      alerts: transformedAlerts,
      marketPrices,
      myListings,
      schemes: transformedSchemes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== CROP ADVISORIES ==========

// @desc    Get crop advisories
// @route   GET /api/farmer/advisories
// @access  Private/Farmer
export const getCropAdvisories = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id);
    const language = farmer.preferredLanguage || 'en';
    const { crop, region } = req.query;

    let query = { isActive: true };

    if (crop) {
      query.crop = crop;
    } else if (farmer.crops && farmer.crops.length > 0) {
      query.crop = { $in: farmer.crops };
    }

    if (region) {
      query.region = region;
    } else {
      query.region = farmer.location;
    }

    const advisories = await CropAdvisory.find(query);

    // Transform to preferred language
    const transformedAdvisories = advisories.map((advisory) => ({
      _id: advisory._id,
      crop: advisory.crop,
      region: advisory.region,
      season: advisory.season,
      sowingAdvice: getMultilingualField(advisory.sowingAdvice, language),
      fertilizerAdvice: getMultilingualField(
        advisory.fertilizerAdvice,
        language
      ),
      pestControlAdvice: getMultilingualField(
        advisory.pestControlAdvice,
        language
      ),
      createdAt: advisory.createdAt,
    }));

    res.json({
      count: transformedAdvisories.length,
      advisories: transformedAdvisories,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== WEATHER & ALERTS ==========

// @desc    Get weather alerts
// @route   GET /api/farmer/alerts
// @access  Private/Farmer
export const getWeatherAlerts = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id);
    const language = farmer.preferredLanguage || 'en';

    const alerts = await WeatherAlert.find({
      region: farmer.location,
      isActive: true,
      validUntil: { $gte: new Date() },
    }).sort({ createdAt: -1 });

    const transformedAlerts = alerts.map((alert) => ({
      _id: alert._id,
      region: alert.region,
      alertType: alert.alertType,
      severity: alert.severity,
      title: getMultilingualField(alert.title, language),
      description: getMultilingualField(alert.description, language),
      affectedCrops: alert.affectedCrops,
      validFrom: alert.validFrom,
      validUntil: alert.validUntil,
      createdAt: alert.createdAt,
    }));

    res.json({
      count: transformedAlerts.length,
      alerts: transformedAlerts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get weather forecast (placeholder)
// @route   GET /api/farmer/weather
// @access  Private/Farmer
export const getWeatherForecast = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id);

    // Placeholder weather data
    const weatherData = {
      location: farmer.location,
      current: {
        temperature: 28,
        humidity: 65,
        rainfall: 0,
        condition: 'Partly Cloudy',
      },
      forecast: [
        {
          day: 'Today',
          high: 32,
          low: 24,
          rainfall: 10,
          condition: 'Cloudy',
        },
        {
          day: 'Tomorrow',
          high: 31,
          low: 23,
          rainfall: 40,
          condition: 'Light Rain',
        },
        {
          day: 'Day After',
          high: 30,
          low: 22,
          rainfall: 60,
          condition: 'Rain',
        },
      ],
    };

    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== MARKET PRICES ==========

// @desc    Get market prices
// @route   GET /api/farmer/market-prices
// @access  Private/Farmer
export const getMarketPrices = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id);
    const { crop, region } = req.query;

    let query = { isActive: true };

    if (crop) {
      query.crop = crop;
    } else if (farmer.crops && farmer.crops.length > 0) {
      query.crop = { $in: farmer.crops };
    }

    if (region) {
      query.region = region;
    }

    const prices = await MarketPrice.find(query).sort({ marketDate: -1 });

    res.json({
      count: prices.length,
      prices,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== CROP SELLING ==========

// @desc    Create crop listing
// @route   POST /api/farmer/crop-listings
// @access  Private/Farmer
export const createCropListing = async (req, res) => {
  try {
    const listing = await CropListing.create({
      ...req.body,
      farmer: req.user._id,
    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my crop listings
// @route   GET /api/farmer/crop-listings
// @access  Private/Farmer
export const getMyCropListings = async (req, res) => {
  try {
    const listings = await CropListing.find({ farmer: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      count: listings.length,
      listings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update crop listing
// @route   PUT /api/farmer/crop-listings/:id
// @access  Private/Farmer
export const updateCropListing = async (req, res) => {
  try {
    const listing = await CropListing.findOne({
      _id: req.params.id,
      farmer: req.user._id,
    });

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    const updatedListing = await CropListing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedListing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete crop listing
// @route   DELETE /api/farmer/crop-listings/:id
// @access  Private/Farmer
export const deleteCropListing = async (req, res) => {
  try {
    const listing = await CropListing.findOne({
      _id: req.params.id,
      farmer: req.user._id,
    });

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    await CropListing.findByIdAndDelete(req.params.id);

    res.json({ message: 'Listing deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== GOVERNMENT SCHEMES ==========

// @desc    Get government schemes
// @route   GET /api/farmer/schemes
// @access  Private/Farmer
export const getGovernmentSchemes = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.user._id);
    const language = farmer.preferredLanguage || 'en';
    const { schemeType } = req.query;

    let query = { isActive: true };

    if (schemeType) {
      query.schemeType = schemeType;
    }

    const schemes = await GovernmentScheme.find(query).sort({
      createdAt: -1,
    });

    const transformedSchemes = schemes.map((scheme) => ({
      _id: scheme._id,
      name: getMultilingualField(scheme.name, language),
      description: getMultilingualField(scheme.description, language),
      eligibility: getMultilingualField(scheme.eligibility, language),
      benefits: getMultilingualField(scheme.benefits, language),
      applicationSteps: getMultilingualField(
        scheme.applicationSteps,
        language
      ),
      schemeType: scheme.schemeType,
      departmentName: scheme.departmentName,
      applicationLink: scheme.applicationLink,
      startDate: scheme.startDate,
      endDate: scheme.endDate,
    }));

    res.json({
      count: transformedSchemes.length,
      schemes: transformedSchemes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check scheme eligibility (placeholder)
// @route   POST /api/farmer/schemes/check-eligibility
// @access  Private/Farmer
export const checkSchemeEligibility = async (req, res) => {
  try {
    const { schemeId } = req.body;
    const farmer = await Farmer.findById(req.user._id);

    const scheme = await GovernmentScheme.findById(schemeId);

    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    // Placeholder eligibility logic
    const eligible = true;
    const message = eligible
      ? 'You are eligible for this scheme'
      : 'You do not meet the eligibility criteria';

    res.json({
      eligible,
      message,
      scheme: {
        name: scheme.name.en,
        schemeType: scheme.schemeType,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
