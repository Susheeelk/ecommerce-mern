import express from 'express'
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import connectDb from './config/db.js'
import userRouter from './routes/user.route.js'
import catRoute from './routes/category.route.js'
import orderRouter from './routes/order.router.js'
import addressRouter from './routes/address.router.js'
import paymentRoutes from "./routes/payment.route.js";
import resRouter from './routes/product.route.js'
dotenv.config()
const app = express()

const port = process.env.PORT || 5000

app.use(cors({
    origin: "https://ecommerce-mern-kappa-rosy.vercel.app",
    credentials: true
}))


app.use(express.json())
app.use(cookieParser())

app.get('/', (req, res) => {
    res.send("jai shree krisna....")
})
// define routr here
app.use('/api/auth', userRouter)
app.use('/api/category', catRoute)
app.use('/api/product', resRouter)
app.use('/api/orders', orderRouter);
app.use('/api/address', addressRouter)
app.use("/api/payments", paymentRoutes);




app.listen(port, () => {
    connectDb()
    console.log("server started", port)
})