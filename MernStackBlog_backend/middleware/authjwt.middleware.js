const jwt = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET_KEY;

//vertifytoken
const vertifyToken = (req, res, next) => {
    const Token = req.headers["x-access-token"];
    if (!Token) {
        return res.status(401).send({ message: "Unauthorized: token is required" });
    }
    jwt.verify(Token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: "Unauthorized: token is invalid" });
        }
        req.username = decoded.username;
        req.authorid = decoded.id;
        next();
    });
}
const authJwt = { vertifyToken };
module.exports = authJwt;
