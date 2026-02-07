import mongoose from 'mongoose';

const weatherAlertSchema = new mongoose.Schema(
  {
    region: {
      type: String,
      required: [true, 'Region is required'],
      trim: true,
    },
    alertType: {
      type: String,
      enum: ['weather', 'pest', 'disease', 'general'],
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    title: {
      en: { type: String, required: true },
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
    description: {
      en: { type: String, required: true },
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
    affectedCrops: [
      {
        type: String,
        trim: true,
      },
    ],
    validFrom: {
      type: Date,
      required: true,
    },
    validUntil: {
      type: Date,
      required: true,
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

const WeatherAlert = mongoose.model('WeatherAlert', weatherAlertSchema);

export default WeatherAlert;
