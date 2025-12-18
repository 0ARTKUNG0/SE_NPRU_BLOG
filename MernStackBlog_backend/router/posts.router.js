const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");

//create http://localhost:5000/api/v1/posts
router.post("/", postController.createPost);
//getall http://localhost:5000/api/v1/postsall
router.get("/postsall", postController.getAllPosts);
//getbyid http://localhost:5000/api/v1/posts/:id
router.get("/id/:id", postController.getByIdPost);
//getbyauthor http://localhost:5000/api/v1/posts/:author
router.get("/author/:author", postController.getByAuthorPost);
//update http://localhost:5000/api/v1/posts/:id
router.put("/updateid/:id", postController.updatePost);
//delete http://localhost:5000/api/v1/posts/:id
router.delete("/deleteid/:id", postController.deletePost);

module.exports = router;

