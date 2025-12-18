const express = require("express");
const router = express.Router();
const UserController = require("../controllers/user.controller");

//register http://localhost:5000/api/v1/user/register
router.post("/register", UserController.register);

//login http://localhost:5000/api/v1/user/login
router.post("/login", UserController.login);

module.exports = router;