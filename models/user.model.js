const mongoose=require('mongoose')
let userSchema=new mongoose.Schema({
    name:{
        type:String,required:true
    },
    email:{
        type:String,required:true,unique:true
    },
    address:String,
    createdAt:{
        type:Date,
        default:Date.now
    }
})
module.exports=mongoose('User',userSchema)

// name (required)
// email (required and must be unique)
// address (optional)
// createdAt (auto-filled with current date)