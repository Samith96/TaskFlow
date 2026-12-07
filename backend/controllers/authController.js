//Handles registration and login of users

const jwt = require('jsonwebtoken');
const User = require('../models/user');


const generateToken = (id) => 
    jwt.sign({id}, process.env.JWT_SECRET, {expiresIn:'7d'}); // generate token with user id and secret key, expires in 7 days


//shape of response send to the client
const userResponse = (user) => ({
    _id:user._id,
    name:user.name,
    email:user.email,
    token:generateToken(user._id)
});

//post /api/auth/register

const registerUser = async (req,res,next) => {
    console.log('BODY:', req.body);
    try{
        const {name,email,password} = req.body;
        const user = await User.create({name,email,password}); // create user in database
        res.status(201).json(userResponse(user)); // send user response to client
    } catch (error) {
        next(error);
    }
};

//post /api/auth/login
const loginUser = async (req,res,next) => {
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email}).select('+password'); // find user by email and include password in query
        if(!user || !(await user.matchPassword(password))){ // if user not found or password does not match
            res.status(401);
            throw new Error('Invalid email or password');
        }
        res.status(200).json(userResponse(user));
    } catch (error) {
        next(error);
    }
};

//get /api/auth/me
const getMe =(req,res) => {
    res.json({
        _id:req.user._id,
        name:req.user.name,
        email:req.user.email,
    });

};
module.exports = {registerUser,loginUser,getMe};
