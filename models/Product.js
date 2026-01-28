const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String
    },

    sku: {
      type: String,
      unique: true,
      sparse: true
    },

    price: {
      type: Number,
      required: true
    },

    taxRate: {
      type: Number,
      default: 0 // GST %
    },

    unit: {
      type: String,
      default: 'pcs'
    },

    stock: {
      type: Number,
      default: 0
    },

    image: {
      url: {
        type: String, // Cloudinary / S3 / local path
      },
      publicId: {
        type: String // useful for Cloudinary delete
      }
    },

    isActive: {
      type: Boolean,
      default: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);
