import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostForm from '../components/posts/PostForm';
import { postsService } from '../services/posts.mock';
import { authService } from '../services/auth.mock';
import Swal from 'sweetalert2';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    const loadPost = () => {
      try {
        const foundPost = postsService.getPostById(id);
        
        if (!foundPost) {
          Swal.fire({
            title: 'Error!',
            text: 'Post not found',
            icon: 'error',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate('/');
          });
          return;
        }

        // Check if current user is the owner
        if (!postsService.isPostOwner(foundPost, currentUser)) {
          Swal.fire({
            title: 'Unauthorized!',
            text: 'You are not authorized to edit this post',
            icon: 'error',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate(`/posts/${id}`);
          });
          return;
        }

        setPost(foundPost);
      } catch (error) {
        console.error('Error loading post:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id, currentUser, navigate]);

  const handleSubmit = async (formData) => {
    try {
      postsService.updatePost(id, formData);
      
      await Swal.fire({
        title: 'Success!',
        text: 'Post updated successfully!',
        icon: 'success',
        confirmButtonText: 'OK'
      });

      navigate(`/posts/${id}`);
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to update post',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body p-8 md:p-12">
            <h1 className="text-3xl font-bold text-center mb-8 text-primary">
              Edit Post
            </h1>
            
            <PostForm 
              initialData={post}
              onSubmit={handleSubmit}
              submitButtonText="Update Post"
            />
          </div>
        </div>
    </div>
  );
};

export default EditPost;
