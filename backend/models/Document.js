const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  chunks: [{
    text: String,
    embedding: [Number], // Array of floats for vector
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Document', documentSchema);
