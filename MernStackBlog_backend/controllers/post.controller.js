const PostModel = require('../models/Post');

//create posts
exports.createPost = async (req, res) => {
    const {title, summary, content, coverImage, author} = req.body;
    if(!title || !summary || !content || !coverImage || !author){
        return res.status(400).send({message: "Please provide title, summary, content, coverImage, and author"});
    }
    try {
        const IfTitleExist = await PostModel.findOne({title});
        if(IfTitleExist){
            return res.status(404).send({message: "Title already exists"});
        }
        const post = new PostModel({title, summary, content, coverImage, author});
        await post.save();
        res.send({message: "Post created successfully", post});
    } catch (error) {
        res.status(500).send({message: error.message || "something occurred while creating post"});
    }
}
//getall posts
exports.getAllPosts = async (req, res) => {
    try {
        const posts = await PostModel.find().populate("author", ["username"]);
        res.send(posts);
    } catch (error) {
        res.status(500).send({message: error || "something occurred while getting posts"});
    }
}
//getbyid posts
exports.getByIdPost = async (req, res) => {
    const {id} = req.params;
    try {
        const post = await PostModel.findById(id).populate("author", ["username"]);
        if(!post){
            return res.status(404).send({message: "Post not found"});
        }
        res.send(post);
    } catch (error) {
        res.status(500).send({message: error || "something occurred while getting post by id"});
    }
}
//getbyauthor posts
exports.getByAuthorPost = async (req, res) => {
    const {author} = req.params;
    try {
        const posts = await PostModel.find({author}).populate("author", ["username"]);
        res.send(posts);
    } catch (error) {
        res.status(500).send({message: error || "something occurred while getting posts by author"});
    }
}
//update posts
exports.updatePost = async (req, res) => {
    const {id} = req.params;
    const {title, summary, content, coverImage} = req.body;
    try {
        const post = await PostModel.findByIdAndUpdate(id, {title, summary, content, coverImage}, {new: true});
        if(!post){
            return res.status(404).send({message: "Post not found"});
        }
        res.send({message: "Post updated successfully", post});
    } catch (error) {
        res.status(500).send({message: error.message || "something occurred while updating post"});
    }
}
//delete posts
exports.deletePost = async (req, res) => {
    const {id} = req.params;
    try {
        const post = await PostModel.findByIdAndDelete(id);
        if(!post){
            return res.status(404).send({message: "Post not found"});
        }
        res.send({message: "Post deleted successfully"});
    } catch (error) {
        res.status(500).send({message: error || "something occurred while deleting post"});
    }
}


