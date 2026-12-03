import mongoose, { Mongoose } from "mongoose";

const userSchema=new mongoose.Schema({
    user_name:{
        type:String,
        required:true
    },
    user_email:{
        type:String,
        required:true
    },
    user_password:{
        type:String,
        required:true
    },
    user_role:{
        type:String,
        enum:["STUDENT","TEACHER"],
        required:true
    }
})

const User=mongoose.model('User',userSchema)
export default User