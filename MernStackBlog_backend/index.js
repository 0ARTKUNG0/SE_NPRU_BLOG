const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
const PORT = process.env.PORT;
const DB_URL = process.env.DB_URL;
const BASE_URL = process.env.BASE_URL;

const userRouter = require("./router/user.router");
const postRouter = require("./router/posts.router");

const app = express();

app.use(express.json());
app.use(cors({ origin:BASE_URL, methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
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
    console.log("Server is running on port http://localhost:"+PORT);
});

