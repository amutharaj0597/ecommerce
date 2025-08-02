const mongoose=require('mongoose')
let orderSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,ref:'User',required:true
    },
    products:[{
        productId:{
            type:mongoose.Schema.Types.ObjectId,ref:'Products',required:true
        },
        quantity:{
            type:Number,
            required:true,
            min:1
        }
    }],
    totalAmount:{
        type:Number,
        required:true,
        min:1
    },
    orderedAt:{
        type:Date,
        default:Date.now
    }
})

module.exports=mongoose.model('Order',orderSchema)


// userId (reference to a user, required)
// products (array of subdocuments) where each product has:
//  productId (reference to a product, required)
//  quantity (required, must be greater than 0)
// totalAmount (required, must be greater than 0)
// orderedAt (auto-filled with current date)