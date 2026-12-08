//Middleware that protects routes that require authentication
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req,res,next) => {
    try{
    //The client sends
    //the token in the authorization header as "Bearer <token>"
    const header = req.headers.authorization;
    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({message:'Not authorized, no token'});
    }
    const token = header.split(' ')[1]; // get the token from the header
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // verify the token

    req.user =await User.findById(decoded.id);
    if(!req.user){
        res.status(401);
        throw new Error('User no longer exists');   
    }
    next();
} catch (error) {
    if(res.statusCode === 200)
        res.status(401);
    next(error);
    }
};

module.exports = {protect};