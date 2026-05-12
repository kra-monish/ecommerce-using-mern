import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    image: String,
    isFeatured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Category', categorySchema);
