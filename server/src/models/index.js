import mongoose from 'mongoose';

const baseOptions = { timestamps: true, versionKey: false };

export const Lead = mongoose.models.Lead || mongoose.model('Lead', new mongoose.Schema({
  need: { type: String, required: true, trim: true, maxlength: 80 },
  budget: { type: String, required: true, trim: true, maxlength: 80 },
  details: { type: String, required: true, trim: true, maxlength: 4000 },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 180 }
}, baseOptions));

export const Booking = mongoose.models.Booking || mongoose.model('Booking', new mongoose.Schema({
  slotUtc: { type: Date, required: true, unique: true, index: true },
  dayLabel: { type: String, required: true, maxlength: 80 },
  timeLabel: { type: String, required: true, maxlength: 20 },
  timezone: { type: String, required: true, maxlength: 80 },
  name: { type: String, trim: true, maxlength: 120 },
  email: { type: String, trim: true, lowercase: true, maxlength: 180 }
}, baseOptions));

export const Subscriber = mongoose.models.Subscriber || mongoose.model('Subscriber', new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true, maxlength: 180 }
}, baseOptions));
