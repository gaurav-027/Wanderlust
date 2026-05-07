const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const placeSchema = new Schema({
  placeName: String,
  type: String,
  description: String,
  bestTime: String,
  requiredTime: String
});

const citySchema = new Schema({
  city: String,
  state: String,
  category: String,
  description: String,
  budget: {
    min: Number,
    max: Number,
    trasnport: Number,
    accomodation: Number,
    foodAndActivities: Number
  },
  placesToVisit: {
    places: [placeSchema]   // 🔥 IMPORTANT FIX
  }
});

module.exports = mongoose.model("City", citySchema);