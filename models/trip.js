const mongoose = require("mongoose");
const schema = mongoose.Schema;

const tripSchema=new schema({
    source : String,
    destination : String,
    guest : Number,
    startDate : String,
    endDate : String,
    status : String,
    owner : {
        type : schema.Types.ObjectId,
        ref : "User"
    },
    geometry : {
        type: {
            type: String,
            enum: ['Point']
        },
        coordinates: {
            type: [Number]
        }
    },
    arrivalTransport : {
        type : schema.Types.ObjectId,
        ref : "Train"
    },
    departureTransport : {
        type : schema.Types.ObjectId,
        ref : "Train"
    },
    cityDetails : {
        type : schema.Types.ObjectId,
        ref : "City"
    }
});

module.exports = mongoose.model("Trip", tripSchema);