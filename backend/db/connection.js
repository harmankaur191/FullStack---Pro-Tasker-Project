import 'dotenv/config';
import Mongoose from "mongoose";
import 'express';


const connection = Mongoose.connect(process.env.MONGO_URI);

export default connection;

