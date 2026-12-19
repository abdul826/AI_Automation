import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';

// Import Auth-Route
import authRouter from './routes/auth.route.js';
dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

// connect DB
await connectDB();

app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

app.use(cookieParser());

// Route
app.use("/api/auth",authRouter)



app.listen(port,()=>{
    console.log(`Server starts at port ${process.env.PORT}`);
});

