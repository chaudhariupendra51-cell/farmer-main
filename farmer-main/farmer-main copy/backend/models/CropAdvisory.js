import mongoose from 'mongoose';

const cropAdvisorySchema = new mongoose.Schema(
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
    sowingAdvice: {
      en: { type: String, default: '' },
      hi: { type: String, default: '' },
      ta: { type: String, default: '' },
      te: { type: String, default: '' },
      ml: { type: String, default: '' },
      kn: { type: String, default: '' },
      mr: { type: String, default: '' },
      gu: { type: String, default: '' },
      pa: { type: String, default: '' },
      bn: { type: String, default: '' },
    },
    fertilizerAdvice: {
      en: { type: String, default: '' },
      hi: { type: String, default: '' },
      ta: { type: String, default: '' },
      te: { type: String, default: '' },
      ml: { type: String, default: '' },
      kn: { type: String, default: '' },
      mr: { type: String, default: '' },
      gu: { type: String, default: '' },
      pa: { type: String, default: '' },
      bn: { type: String, default: '' },
    },
    pestControlAdvice: {
      en: { type: String, default: '' },
      hi: { type: String, default: '' },
      ta: { type: String, default: '' },
      te: { type: String, default: '' },
      ml: { type: String, default: '' },
      kn: { type: String, default: '' },
      mr: { type: String, default: '' },
      gu: { type: String, default: '' },
      pa: { type: String, default: '' },
      bn: { type: String, default: '' },
    },
    season: {
      type: String,
      enum: ['kharif', 'rabi', 'zaid', 'all'],
      default: 'all',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
  },
  {
    timestamps: true,
  }
);

const CropAdvisory = mongoose.model('CropAdvisory', cropAdvisorySchema);

export default CropAdvisory;
