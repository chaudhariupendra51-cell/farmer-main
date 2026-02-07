import mongoose from 'mongoose';

const marketPriceSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: [true, 'Crop name is required'],
      trim: true,
    },
    region: {
      type: String,
      required: [true, 'Region is required'],
      trim: true,
    },
    pricePerQuintal: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    unit: {
      type: String,
      default: 'quintal',
    },
    demandLevel: {
      type: String,
      enum: ['low', 'medium', 'high', 'very-high'],
      default: 'medium',
    },
    trend: {
      type: String,
      enum: ['rising', 'stable', 'falling'],
      default: 'stable',
    },
    marketDate: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
  },
  {
    timestamps: true,
  }
);

const MarketPrice = mongoose.model('MarketPrice', marketPriceSchema);

export default MarketPrice;
