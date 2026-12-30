const mongoose = require('mongoose');

const menuVisibilitySchema = new mongoose.Schema(
  {
    sambar: {
      type: Boolean,
      default: true
    },

    dal: {
      type: Boolean,
      default: true
    },

    defaultBrinjal: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  'MenuVisibility',
  menuVisibilitySchema
);