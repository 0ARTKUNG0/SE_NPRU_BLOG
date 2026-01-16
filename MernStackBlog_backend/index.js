const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL;

const userRouter = require("./router/user.router");
const postRouter = require("./router/posts.router");

const app = express();

app.use(express.json());

// CORS configuration for production
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    process.env.FRONTEND_URL // For Vercel URL
].filter(Boolean);

app.use(cors({ 
    origin: function(origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(null, true); // Allow all origins for now, you can restrict later
        }
    }, 
    methods: ['GET', 'POST', 'PUT', 'DELETE'], 
    credentials: true 
}));

app.get('/', (req, res) => {
    res.send("<h1>Welcome to the NPRU Blog Restful API</h1>");
});

//connect to mongoDB
if(!DB_URL){
    console.error("MongoDB URL is missing. Please set it in your .env file.");
    process.exit(1);
}else{
    mongoose.connect(DB_URL)
    .then(() => {
        console.log("Connected to MongoDB successfully");
    })
    .catch((err) => {
        console.error("MongoDB connection error", err.message);
    });
}

//use router
app.use("/api/v1/user", userRouter);
//post router
app.use("/api/v1/posts", postRouter);

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});
