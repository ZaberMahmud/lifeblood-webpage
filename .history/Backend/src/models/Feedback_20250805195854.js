// models/Feedback.js
const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  rating: { type: Number, min: 0, max: 5 },
  message: { type: String, required: true },
  feedbackType: { 
    type: String, 
    enum: ['general', 'donation', 'website', 'suggestion'],
    default: 'general'
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', feedbackSchema);