require('dotenv').config();

const express = require('express');
const app = express();

const fileUpload = require('express-fileupload');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const { connectDB } = require('./config/database');
const { cloudinaryConnect } = require('./config/cloudinary');

const userRoutes = require('./routes/user');
const profileRoutes = require('./routes/profile');
const paymentRoutes = require('./routes/payments');
const courseRoutes = require('./routes/course');

// middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "*", credentials: true }));

app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: '/tmp'
    })
);

// routes
app.use('/api/v1/auth', userRoutes);
app.use('/api/v1/profile', profileRoutes);
app.use('/api/v1/payment', paymentRoutes);
app.use('/api/v1/course', courseRoutes);

// default route
app.get('/', (req, res) => {
    res.send("Server is running");
});

// connections
connectDB();
cloudinaryConnect();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server Started on PORT ${PORT}`);
});