//task documentation
//every task belong to exactly one user, so we will use reference to user model

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId, // reference to user model
        ref:'User', // reference to user model
        required:true, // every task must belong to a user  
    },
    title:{
        type:String,
        required:[true,'Title is required'], trim:true,maxlength:[120,'Title must be less than 120 characters']
    },
    description:{
        type:String,
        trim:true,default:''},
    priority:{
        type:String,
        enum:['low','medium','high'], // only allow these values
        default:'medium'
    },
    completed:{
        type:Boolean,
        default:false
    },
},
{timestamps:true},); // add createdAt and updatedAt fields

module.exports = mongoose.model('Task', taskSchema);