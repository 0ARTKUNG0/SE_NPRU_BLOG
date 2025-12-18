import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postsService } from '../services/posts.mock';
import { authService } from '../services/auth.mock';
import dompurify from 'dompurify';

const PostDetail = () => {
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
          navigate('/404');
          return;
        }
        setPost(foundPost);
      } catch (error) {
        console.error('Error loading post:', error);
        navigate('/404');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id, navigate]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isOwner = post && postsService.isPostOwner(post, currentUser);

  const handleEdit = () => {
    navigate(`/posts/${post.id}/edit`);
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
    <div className="max-w-4xl mx-auto">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body p-8 md:p-12">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <h2 className="card-title text-4xl font-bold text-primary">
              {post.title}
            </h2>
            {isOwner && (
              <button 
                onClick={handleEdit}
                className="btn btn-warning btn-sm"
              >
                Edit Post
              </button>
            )}
          </div>

          {/* Meta Info */}
          <div className="flex gap-4 text-sm text-base-content opacity-70 mb-6">
            <p><strong>Published:</strong> {formatDate(post.createdAt)}</p>
            <p><strong>By</strong> {post.author}</p>
          </div>

          {/* Summary */}
          <div className="alert alert-info mb-6">
            <span className="font-semibold">{post.summary}</span>
          </div>

          {/* Featured Image */}
          {post.cover && (
            <figure className="mb-6 rounded-lg overflow-hidden">
              <img
                src={post.cover}
                alt={post.title}
                className="w-full h-96 object-cover"
              />
            </figure>
          )}

          {/* Content with HTML sanitization */}
          <div className="content text-white prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: dompurify.sanitize(post.content) }} />
          </div>

          {/* Back Button */}
          <div className="card-actions justify-start mt-8">
            <button 
              onClick={() => navigate('/')}
              className="btn btn-outline btn-primary"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
