const mongoose = require('mongoose');

const itemSchema = mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  description: String,
}, { timestamps: true });

const item = mongoose.model('Item', itemSchema);

module.exports = item;