const mongoose=require("mongoose");
const schema=mongoose.Schema;

const trainSchema = new schema({
  trainNumber: {
    type: String,
    required: true,
  },
  trainName: {
    type: String,
    required: true
  },
  fromCity: {
    type: String,
    required: true
  },
  toCity: {
    type: String,
    required: true
  },
  departureTime: String,
  arrivalTime: String,
  duration: String,
  distanceKm: Number,
  classesAvailable: [String],
  daysRunning: [String],
  fare: {
    sleeper: Number,
    ac3: Number,
    ac2: Number,
    ac1: Number
  }
});

module.exports = mongoose.model("Train",trainSchema);