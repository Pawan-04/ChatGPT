const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");

async function authUser(req,res,next){
    const {token} = req.cookies;
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        const user = await userModel.findById(decoded.id);
        req.user = user;

        next();
    }
    catch(err){
        res.status
    }
}


module.exports = {authUser};