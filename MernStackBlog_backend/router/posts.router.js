const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");
const authJwt = require("../middleware/authjwt.middleware");
const fileMiddleware = require("../middleware/file.middleware");

// Create post with file upload
// POST http://localhost:5000/api/v1/posts
router.post("/", 
    authJwt.vertifyToken, 
    fileMiddleware.upload, 
    fileMiddleware.uploadToFirebase, 
    postController.createPost
);

// Get all posts
// GET http://localhost:5000/api/v1/posts/postsall
router.get("/postsall", postController.getAllPosts);

// Get post by ID
// GET http://localhost:5000/api/v1/posts/id/:id
router.get("/id/:id", postController.getByIdPost);

// Get posts by author
// GET http://localhost:5000/api/v1/posts/author/:author
router.get("/author/:author", postController.getByAuthorPost);

// Update post with file upload
// PUT http://localhost:5000/api/v1/posts/updateid/:id
router.put("/updateid/:id", 
    authJwt.vertifyToken, 
    fileMiddleware.upload, 
    fileMiddleware.uploadToFirebase, 
    postController.updatePost
);

// Delete post
// DELETE http://localhost:5000/api/v1/posts/deleteid/:id
router.delete("/deleteid/:id", authJwt.vertifyToken, postController.deletePost);

module.exports = router;
