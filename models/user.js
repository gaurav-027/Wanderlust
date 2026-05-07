const mongoose = require("mongoose");
const schema = mongoose.Schema;
const userSchema = new schema({
  fullname : String,
  username:{
    type:String,
    required:true
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  type: String,
  joined : Date,
  image : String,
  trips : [
        {
            type : schema.Types.ObjectId,
            ref : "Trip"
        },
    ],
});


module.exports = mongoose.model("User", userSchema);