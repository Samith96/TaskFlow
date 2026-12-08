// user documrnt in mongodb
const mongoose = require('mongoose');
const bycrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Name is required'], trim:true
    },
    email:{
        type:String,
        required:[true,'Email is required'],
        unique:true,// unique email
        trim:true
    },
    password:{
        type:String,
        required:[true,'Password is required'],
        minlength:[6,'Password must be at least 6 characters long'],
        select:false,// do not return password in queries
    },
},
{timestamps:true},); // add createdAt and updatedAt fields

// runs before every save operation to hash password before saving to database
// runs before every save to hash the password
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return; // skip if password unchanged
  this.password = await bycrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = async function(plainPassword){
    return bycrypt.compare(plainPassword, this.password); // compare plain password with hashed password
};

module.exports = mongoose.model('User', userSchema);
