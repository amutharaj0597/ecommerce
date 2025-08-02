const express=require("express")
const cors=require("cors")
const dotenv=require("dotenv")
const connectdb=require("./config/db")
const productRoutes=require("./routes/product.routes")
const userRoutes=require("./routes/user.routes")
const orderRoutes=require("./routes/order.routes")
const app=express()
app.use(express.json())
dotenv.config()
app.use(cors())
app.use('/products',productRoutes)
app.use('/orders',orderRoutes)
app.use('/users',userRoutes)

app.get('/',(req,res)=>{
    res.send("not found")
})

app.listen(3000,async()=>{
    await connectdb()
    console.log("server starts at port 3000")
})