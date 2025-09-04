const mongoose = require('mongoose')
const Joi = require('joi')

//To connect with user
const userSchema = new mongoose.Schema(
    {
        firstName:{type: String,required: true,trim:true, minlength: 2},
        lastName:{type: String,required: true, trim:true,minlength: 2},
        email:{type: String,required: true, unique:true, lowercase:true,trim:true},
        passwordHash:{type: String,required:true,}
    },
    {timestamps:true}        // for viewing user login time
)
const User = mongoose.model('User',userSchema);      //userSchema for creating user database

const registerSchema = Joi.object({     //This is for registering
    firstName:Joi.string().min(2).required(),
    lastName:Joi.string().min(2).required(),
    email:Joi.string().min(2).required(),
    password:Joi.string().min(6).required()
});
const loginSchema = Joi.object(           //This for logging in .
    {
        email:Joi.string().email().required(),
        password:Joi.string().min(6).required()
    }
);
module.exports ={User,registerSchema,loginSchema};