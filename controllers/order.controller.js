const Order=require('../models/order.model')
const Product=require('../models/product.model')

exports.getOrders=async(req,res)=>{
    const order=await Order.find()
    res.send(order)
}

