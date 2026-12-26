const mongoose = require('mongoose');

const CATEGORIES = [
  'liquid-foundations',
  'eyeshadows',
  'lipsticks',
  'face-makeup',
  'skincare',
  'beauty-essentials'
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: 120
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
      maxlength: 80
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: CATEGORIES
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 2000
    },
    highlights: {
      type: [String],
      default: []
    },
    shortDescription: {
      type: String,
      trim: true,
      maxlength: 220,
      default: ''
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required'],
      trim: true
    },
    affiliateUrl: {
      type: String,
      required: [true, 'Affiliate purchase URL is required'],
      trim: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    trending: {
      type: Boolean,
      default: false
    },
    bestseller: {
      type: Boolean,
      default: false
    },
    sortOrder: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

productSchema.index({ name: 'text', brand: 'text', description: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ featured: 1, trending: 1, bestseller: 1 });

productSchema.virtual('id').get(function getId() {
  return this._id.toHexString();
});

module.exports = mongoose.model('Product', productSchema);
module.exports.CATEGORIES = CATEGORIES;
