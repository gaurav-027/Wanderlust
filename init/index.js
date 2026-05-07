const mongoose=require("mongoose");
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const db_url=process.env.DBURL;
const Trains=require("../models/train.js");
const City=require("../models/city.js");
const initTrain=require("./traindb.js");
const initCity=require("./citydb.js");

async function main(){
    await mongoose.connect(db_url);
}

main().then(()=>{
    console.log("Database bhi mil gya");
    return initDB();
}).catch((err)=>{
    console.log("Ruk kuchh dikkkat hai",err);
})

const initDB=async ()=>{
    await Trains.deleteMany({});
    await Trains.insertMany(initTrain.data);
    await City.deleteMany({});
    await City.insertMany(initCity.cityData);
    console.log("success");
}