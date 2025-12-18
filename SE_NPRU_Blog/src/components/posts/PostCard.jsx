import { useNavigate } from 'react-router-dom';

const PostCard = ({ post, index }) => {
  const navigate = useNavigate();
  
  // Alternate layout: even index = image left, odd index = image right
  const isImageLeft = index % 2 === 0;

  const handleClick = () => {
    navigate(`/posts/${post.id}`);
  };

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

  return (
    <div 
      className="card bg-base-100 shadow-xl cursor-pointer hover:shadow-2xl transition-all duration-300 post-card"
      onClick={handleClick}
    >
      <div className={`flex flex-col ${isImageLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-0`}>
        {/* Image Section */}
        <div className="md:w-2/5">
          <figure className="h-64 md:h-full">
            <img 
              src={post.cover} 
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </figure>
        </div>

        {/* Content Section */}
        <div className="md:w-3/5 card-body">
          <h2 className="card-title text-2xl font-bold text-primary">
            {post.title}
          </h2>
          
          <div className="flex gap-4 text-sm text-base-content opacity-70 my-2">
            <span className="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(post.createdAt)}
            </span>
          </div>

          <p className="text-base-content opacity-80">
            {post.summary}
          </p>

          <div className="card-actions justify-end mt-4">
            <button className="btn btn-primary btn-sm">
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
