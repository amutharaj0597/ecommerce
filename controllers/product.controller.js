const Product=require('../models/product.model')
exports.createProduct=async(req,res)=>{
    try {
        const product= await Product.create(req.body)
    res.send(product)
    } catch (error) {
        res.send(error)
    }
}
exports.getProducts=async(req,res)=>{
    const product=await Product.find()
    res.send(product)
}
exports.updateProduct=async(req,res)=>{
    let updated=await Product.findByIdAndUpdate(req.body)
    res.send(updated)
}
exports.deleteproduct=async(req,res)=>{
    await Product.findOneAndDelete()
}