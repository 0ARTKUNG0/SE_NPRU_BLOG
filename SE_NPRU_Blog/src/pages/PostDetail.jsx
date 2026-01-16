import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import postsService from "../services/posts.service";
import { UserContext } from "../context/user.context";
import Swal from "sweetalert2";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useContext(UserContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const response = await postsService.getPostById(id);
        if (response.status === 200) {
          setPost(response.data);
        }
      } catch (error) {
        console.error("Error loading post:", error);
        Swal.fire({
          title: "Error",
          text: error?.response?.data?.message || "Post not found",
          icon: "error",
        });
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id, navigate]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Check if current user is the author
  const isOwner = post && userInfo?.id === post?.author?._id;

  const handleEdit = () => {
    navigate(`/posts/${post._id}/edit`);
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await postsService.deletePost(post._id);
        Swal.fire("Deleted!", "Your post has been deleted.", "success");
        navigate("/");
      } catch (error) {
        Swal.fire(
          "Error!",
          error?.response?.data?.message || "Failed to delete post",
          "error"
        );
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  const authorName =
    typeof post.author === "object" ? post.author?.username : post.author;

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
              <div className="flex gap-2">
                <button onClick={handleEdit} className="btn btn-warning btn-sm">
                  Edit
                </button>
                <button onClick={handleDelete} className="btn btn-error btn-sm">
                  Delete
                </button>
              </div>
            )}
          </div>

          {/* Meta Info */}
          <div className="flex gap-4 text-sm text-base-content opacity-70 mb-6">
            <p>
              <strong>Published:</strong> {formatDate(post.createdAt)}
            </p>
            <p>
              <strong>By </strong>
              <Link
                to={`/author/${post.author?._id}`}
                className="text-primary hover:underline"
              >
                @{authorName}
              </Link>
            </p>
          </div>

          {/* Summary */}
          <div className="alert alert-info mb-6">
            <span className="font-semibold">{post.summary}</span>
          </div>

          {/* Featured Image */}
          {post.coverImage && (
            <figure className="mb-6 rounded-lg overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-96 object-cover"
              />
            </figure>
          )}

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none text-base-content"
            style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Back Button */}
          <div className="card-actions justify-start mt-8">
            <button
              onClick={() => navigate("/")}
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
