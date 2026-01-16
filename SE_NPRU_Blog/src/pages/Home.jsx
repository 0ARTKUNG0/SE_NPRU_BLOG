import React, { useState, useEffect } from "react";
import Post from "./Post";
import postsService from "../services/posts.service";

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await postsService.getAllPosts();
                setPosts(response.data || []);
            } catch (error) {
                console.error("Error fetching posts:", error);
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {posts.length > 0 ? (
                posts.map((post, index) => (
                    <Post PostDetail={post} index={index} key={post._id || post.id}/>
                ))
            ) : (
                <div className="text-center py-10">
                    <h2 className="text-2xl font-bold opacity-70">No posts found</h2>
                    <p className="mt-2">Be the first to create one!</p>
                </div>
            )}
        </div>
    );
};

export default Home;