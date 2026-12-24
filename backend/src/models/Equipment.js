import mongoose from 'mongoose';

export const STATUSES = ['Available', 'In use', 'Maintenance', 'Retired'];

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    type: { type: String, required: true, trim: true, maxlength: 40 },
    status: { type: String, enum: STATUSES, default: 'Available', index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Equipment', equipmentSchema);
