require('dotenv').config();
const express=require("express");
const app=express();
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const bcrypt=require("bcrypt");
const passport = require('passport');
const session=require("express-session");
const user=require("./models/user.js");
const flash=require("connect-flash");
const mongoose=require("mongoose");
const db_url=process.env.DBURL;
const Trains=require("./models/train.js");
const Trips=require("./models/trip.js");
const City=require("./models/city.js")
const sendWelcomeEmail = require("./sendEmail");
const getCityPhotos = require("./utils/unsplash");
const getWeather = require("./utils/weather");
const mbxGeocoding=require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken=process.env.mapToken;
const geocodingClient=mbxGeocoding({accessToken:mapToken});
// const multer=require("multer");
// const {storage}=require("./utils/cloud.js");
// const upload=multer({storage});

async function main(){
    await mongoose.connect(db_url);
}

main().then(()=>{
    console.log("Database bhi mil gya");
}).catch((err)=>{
    console.log("Ruk kuchh dikkkat hai",err);   
});


app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views","body"));
app.engine("ejs",ejsMate);
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.static(path.join(__dirname,"/images")));
app.use(express.urlencoded({extended:true}));

const sessionOption={
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        expires:new Date(Date.now()+1000*60*60*24*3),
        maxAge:1000*60*60*24*3,
        httpOnly:true
    }
}

require("./config/passport")(passport);
app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})


app.get("/",(req,res)=>{
    res.render('travel.ejs');
})

app.post("/transport",async(req,res)=>{
    const trip=req.body.trip;
    const arrivalTrains = await Trains.find({
      fromCity: trip.source,
      toCity: trip.destination
    });
    const departureTrains = await Trains.find({
      fromCity: trip.destination,
      toCity: trip.source
    });
    let response=await geocodingClient.forwardGeocode({query: trip.destination,limit: 1}).send();
    const newTrip=new Trips(trip);
    newTrip.status="Draft";
    newTrip.owner=req.user._id;
    newTrip.geometry=response.body.features[0].geometry;
    await newTrip.save();
    res.render('transport.ejs',{arrivalTrains,departureTrains,newTrip});
})


app.post("/dashboard/:id",async(req,res)=>{
    let {id}=req.params;
    const trip=await Trips.findById(id);
    let arrivalID=req.body.arrivalTrain;
    let departureID=req.body.departureTrain;
    const arrivalTrain=await Trains.findById(arrivalID);
    const departureTrain=await Trains.findById(departureID);
    trip.arrivalTransport=arrivalTrain;
    trip.departureTransport=departureTrain;
    const city=await City.findOne({city:trip.destination});
    trip.cityDetails=city;
    trip.status="Planned";
    await trip.save();
    const User=await user.findById(req.user._id);
    User.trips.push(trip._id);
    await User.save();
    const weather = await getWeather(trip.destination);
    const photos = await getCityPhotos(trip.destination);
    res.render('dashboard.ejs',{trip,weather,photos});
})

app.get('/user', async (req, res) => {
    if (!req.isAuthenticated()){
        req.flash("error","kindly Log in");
        res.redirect("/auth");
    };

    const userDetails = await user.findById(req.user._id).populate("trips");
    // console.log(userDetails);
    const trip=await Trips.findOne({owner:req.user._id});
    const city=await City.findOne({city:trip.destination});
    // console.log(city);
    res.render('user.ejs', { userDetails,trip,city });
});


// app.put('/user',async(req,res)=>{
//     // const User=await user.findByIdAndUpdate(req.user._id);
//     // const {fullname,travelType}=req.body;
//     console.log(req.body);
//     res.send("hello");
// })

app.get('/auth',(req,res)=>{
    res.render('auth.ejs');
})

app.post('/signup', async (req, res,next) => {
    let { username, email, password } = req.body;
    const existingUser = await user.findOne({ username });
        if (existingUser) {
            req.flash("error", "User Already Existing");
            res.redirect("/auth");
        }
        const saltRounds = 10;
        const hashed = await bcrypt.hash(password, saltRounds);
        const createdUser = new user({
            username,
            email,
            password: hashed,
            joined : new Date()
        });

        await createdUser.save();
         await sendWelcomeEmail(email, username);

        req.logIn(createdUser,(err)=>{
            if(err){
                return next(err);
            }
             req.flash("success", "Account created successfully");
            return res.redirect('/');
        })
});

app.post('/login',
  passport.authenticate('local', {
    failureRedirect: '/auth',
    failureFlash: true 
  }),(req,res)=>{
    req.flash("success", "Welcome Back to AirStay");
    res.redirect('/');
  }
);

app.get('/logout',(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You are successfully Logged Out");
        res.redirect('/');
    })
})



app.listen(6969,()=>{
    console.log("Sab sahi hai");
    console.log("Jao http://localhost:6969 par");
})