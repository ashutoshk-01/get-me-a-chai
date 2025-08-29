import mongoose from 'mongoose';

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(`mongodb+srv://ashukirjat:ashutosh@cluster0.mskfo.mongodb.net/Chai`, {
      useNewUrlParser: true,
    });
    console.log(`MongoDB Connected: {conn.connection.host}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

export default connectDb;