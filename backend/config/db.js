import mongoose from 'mongoose';
import 'dotenv/config';

export const connectDB = async () => {
    try{
        const mongoURI = process.env.NODE_ENV === 'production' ? process.env.MONGO_URI_PROD : process.env.MONGO_URI_DEV;
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected:", mongoose.connection.name);
        console.log('MongoDB connected successfully');
    }
    catch(error){
        console.error('Error connecting to MongoDB:', error);
    }
}