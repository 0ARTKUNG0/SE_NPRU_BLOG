import { useNavigate } from 'react-router-dom';
import PostForm from '../components/posts/PostForm';
import { postsService } from '../services/posts.mock';
import { authService } from '../services/auth.mock';
import Swal from 'sweetalert2';

const CreatePost = () => {
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();

  const handleSubmit = async (formData) => {
    try {
      const newPost = postsService.createPost(formData, currentUser);
      
      await Swal.fire({
        title: 'Success!',
        text: 'Post created successfully!',
        icon: 'success',
        confirmButtonText: 'OK'
      });

      navigate(`/posts/${newPost.id}`);
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to create post',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body p-8 md:p-12">
            <h1 className="text-3xl font-bold text-center mb-8 text-primary">
              Create New Post
            </h1>
            
            <PostForm 
              onSubmit={handleSubmit}
              submitButtonText="Create Post"
            />
          </div>
        </div>
    </div>
  );
};

export default CreatePost;
