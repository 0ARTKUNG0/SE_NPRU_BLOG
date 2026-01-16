import api from "./api";
const API_URL = import.meta.env.VITE_POST_BASE_URL;

// Create post with FormData (for file upload)
const createPost = async (formData) => {
    return await api.post(API_URL, formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
};

// Get all posts
const getAllPosts = async () => {
    return await api.get(API_URL + "/postsall");
};

// Get post by id
const getPostById = async (id) => {
    return await api.get(API_URL + "/id/" + id);
};

// Get post by author
const getPostByAuthor = async (author) => {
    return await api.get(API_URL + "/author/" + author);
};

// Update post with FormData (for file upload)
const updatePost = async (id, formData) => {
    return await api.put(API_URL + "/updateid/" + id, formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
};

// Delete post
const deletePost = async (id) => {
    return await api.delete(API_URL + "/deleteid/" + id);
};

const postsService = {
    createPost,
    getAllPosts,
    getPostById,
    getPostByAuthor,
    updatePost,
    deletePost,
};

export default postsService;