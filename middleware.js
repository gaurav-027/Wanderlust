module.exports.isLoggedIn=(req,res,next)=>{
     if(!req.isAuthenticated()){
        // req.session.redirectUrl=req.originalUrl;
        req.flash("error","You Must be Logged In");
        return res.redirect('/error');
    }
    next();
}