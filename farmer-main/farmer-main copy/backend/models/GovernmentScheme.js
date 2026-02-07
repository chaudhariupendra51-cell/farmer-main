import mongoose from 'mongoose';

const governmentSchemeSchema = new mongoose.Schema(
  {
    name: {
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
    eligibility: {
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
    benefits: {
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
    applicationSteps: {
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
    schemeType: {
      type: String,
      enum: ['subsidy', 'loan', 'insurance', 'training', 'equipment', 'other'],
      required: true,
    },
    departmentName: {
      type: String,
      trim: true,
    },
    applicationLink: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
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

const GovernmentScheme = mongoose.model('GovernmentScheme', governmentSchemeSchema);

export default GovernmentScheme;
