import express from 'express';
import { connectdb } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import orderRouter from './routes/orderRoute.js';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('API running');
});

connectdb();

app.use('/api/food', foodRouter);
app.use('/images', express.static('uploads'));
app.use('/api/user', userRouter);
// FIX: was missing — needed for PlaceOrder page and admin Orders page
app.use('/api/order', orderRouter);

app.listen(3000);
console.log('http://localhost:3000/');