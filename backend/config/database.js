
const mongoose = require('mongoose');
require('dotenv').config();

exports.connectDB = async () => {
    const uri = process.env.DATABASE_URL;

    if (!uri) {
        console.error('DATABASE_URL is missing');
        process.exit(1);
    }

    try {
        const scheme = uri.split('://')[0];
        const addressPart = uri.split('://')[1]?.split('/')[0];
        const hostsPart = addressPart?.substring(
            addressPart.lastIndexOf('@') + 1
        );

        console.log('MongoDB scheme:', scheme);
        console.log(
            'MongoDB host(s):',
            hostsPart?.split(',').map(host => host.split(':')[0])
        );

        await mongoose.connect(uri);

        console.log('Database connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};
