const User=require('../models/user.model')
exports.createUser=async (req,res)=>{
    try {
       let user=await User.create(req.body)
    res.send(user) 
    } catch (error) {
        res.send(error)
    }
}
exports.getUser=async(req,res)=>{
    try {
        let user=await User.find(req.body)
    res.send(user)
    } catch (error) {
        res.send(error)
    }
}