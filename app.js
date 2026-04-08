import express from 'express';
import { ENV } from './utils/env.js';
import connectDB from './config/db.js';

const port = ENV.PORT;

const app = express();

app.use(express.json());
connectDB();

// app.use("/", urlRoutes);


app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})