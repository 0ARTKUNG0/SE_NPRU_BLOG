const bcrypt = require('bcrypt');
const UserModel = require('../models/User');
const SALT = bcrypt.genSaltSync(10);
const jwt = require('jsonwebtoken');
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET_KEY;

exports.register = async (req, res) => {
    const {username, password} = req.body;
    if(!username || !password){
        return res.status(400).send({message: "Please provide username and password"});
    }
    const exittingUser = await UserModel.findOne({username});
    if(exittingUser){
        return res.status(400).send({message: "Username is already used"});
    }
    try {
        const SALT = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, SALT);
        const User = new UserModel(
            {username, 
            password: hashedPassword
        });
        await User.save();
        res.send({message: "User registered successfully"
        });
    } catch (error) {
        res.status(500).send({message:error || "something occurred while registriction"});
    }
};

exports.login = async (req, res) => {
    //1 check username and password
    const {username, password} = req.body;
    if(!username || !password){
        return res.status(400).send({message: "Please provide username and password"});
    }
    //2 check user is exist
    try {
        const userDoc = await UserModel.findOne({username});
        if(!userDoc){
            return res.status(404).send({message: "User not found"});
        }
    //3 check password is correct
        const isPasswordMatched = await bcrypt.compare(password, userDoc.password);
        if(!isPasswordMatched){
            return res.status(401).send({message: "Invalid password"});
        }
    //4 generate token
    jwt.sign({username, id: userDoc._id}, JWT_SECRET, (err, token) => {
        if(err){
            return res.status(500).send({message: "Internal server error: Authentication failed"});
        }
        //5 send token to client
        //5 send token to client
        res.send({
            message: "User logged in successfully", 
            accessToken: token,
            username: userDoc.username,
            id: userDoc._id
        });
    });
        } catch (error) {
        res.status(500).send({message:error || "something occurred while login"});
    }
}