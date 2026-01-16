const PostModel = require('../models/Post');
const UserModel = require('../models/User');
const authJwt = require('../middleware/authjwt.middleware');
const { bucket } = require('../config/firebase.config');

// Helper function to delete image from Firebase Storage
const deleteFromFirebase = async (imageUrl) => {
    if (!imageUrl || !imageUrl.includes('storage.googleapis.com')) return;
    
    try {
        // Extract file path from URL
        // URL format: https://storage.googleapis.com/bucket-name/path/to/file.jpg
        const urlParts = imageUrl.split('/');
        const bucketIndex = urlParts.findIndex(part => part.includes('.firebasestorage.app') || part.includes('.appspot.com'));
        if (bucketIndex === -1) return;
        
        const filePath = urlParts.slice(bucketIndex + 1).join('/');
        if (filePath) {
            await bucket.file(filePath).delete();
            console.log('Deleted old image:', filePath);
        }
    } catch (error) {
        console.error('Error deleting old image:', error.message);
        // Don't throw - image deletion is not critical
    }
};

//create posts
exports.createPost = async (req, res) => {
    const {title, summary, content, coverImage} = req.body;
    const authorid = req.authorid;
    
    // Use Firebase URL if file was uploaded, otherwise use coverImage from body
    const finalCoverImage = req.firebaseUrl || coverImage;
    
    if(!title || !summary || !content || !finalCoverImage){
        return res.status(400).send({message: "Please provide title, summary, content, and coverImage"});
    }
    try {
        const IfTitleExist = await PostModel.findOne({title});
        if(IfTitleExist){
            return res.status(400).send({message: "Title already exists"});
        }
        //check author exists
        const authorExists = await UserModel.findById(authorid);
        if(!authorExists){
            return res.status(404).send({message: "Author not found"});
        }
        const post = new PostModel({title, summary, content, coverImage: finalCoverImage, author: authorid});
        await post.save();
        res.send({message: "Post created successfully", post});
    } catch (error) {
        res.status(500).send({message: error.message || "Something occurred while creating post"});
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
    const { id } = req.params;
    const authorid = req.authorid;
    if (!id) {
        return res.status(400).json({ message: "Post ID is required" });
    }
    const { title, coverImage, content, summary } = req.body;
    
    // Use Firebase URL if new file was uploaded, otherwise use coverImage from body
    const finalCoverImage = req.firebaseUrl || coverImage;
    
    try {
        const postDoc = await PostModel.findOne({ _id: id, author: authorid });
        if (!postDoc) {
            return res.status(404).json({ message: "Post not found or you are not the author" });
        }
        
        // Delete old image from Firebase if new image is uploaded
        if (req.firebaseUrl && postDoc.coverImage) {
            await deleteFromFirebase(postDoc.coverImage);
        }
        
        if (title) postDoc.title = title;
        if (finalCoverImage) postDoc.coverImage = finalCoverImage;
        if (content) postDoc.content = content;
        if (summary) postDoc.summary = summary;
        await postDoc.save();
        res.send({ message: "Post updated successfully", data: postDoc });
    } catch (error) {
        res.status(500).send({ message: error.message || "something occurred while updating post" });
    }

}
//delete posts
exports.deletePost = async (req, res) => {
    const {id} = req.params;
    const authorid = req.authorid;
    //check id
    if (!id) {
        return res.status(400).json({ message: "Post ID is required" });
    }
    try {
        const postDoc = await PostModel.findOneAndDelete({ _id: id, author: authorid });
        if (!postDoc) {
            return res.status(404).json({ message: "Post not found or you are not the author" });
        }
        
        // Delete image from Firebase
        if (postDoc.coverImage) {
            await deleteFromFirebase(postDoc.coverImage);
        }
        
        res.send({ message: "Post deleted successfully", data: postDoc });
    } catch (error) {
        res.status(500).send({ message: error.message || "something occurred while deleting post" });
    }
}