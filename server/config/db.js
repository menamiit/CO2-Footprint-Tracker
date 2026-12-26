const mongoose = require('mongoose');

const connectDB = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error('MONGO_URL environment variable is required');
    }

    await mongoose.connect(process.env.MONGO_URL);
    console.log('DB Connected');
};

module.exports = connectDB;