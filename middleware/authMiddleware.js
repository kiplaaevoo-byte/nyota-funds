function requireLogin(req,res,next){

    if(!req.session.user){

        return res.status(401).json({

            success:false,

            message:"Please login."

        });

    }

    next();

}

module.exports=requireLogin;