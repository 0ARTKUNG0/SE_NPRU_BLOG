import { Link } from "react-router-dom";

const Post = ({ PostDetail, index = 0 }) => {
  const { _id, title, coverImage, author, createdAt, summary } = PostDetail;
  
  // Handle author being either an object or string
  const authorName = typeof author === 'object' ? author?.username : author;
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  const isEven = index % 2 === 0; 
  
  return (
    <div
      className={`card lg:card-side bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] ${isEven ? 'lg:flex-row-reverse' : ''}`}
    >
      <figure className="lg:w-2/5">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-64 lg:h-full object-cover"
        />
      </figure>
      <div className="card-body lg:w-3/5">
        <h2 className="card-title text-2xl font-bold text-primary">
          {title}
        </h2>
        <p className="text-sm text-base-content opacity-70 mb-2">
          <strong>Author:</strong> {authorName} | <strong>Published:</strong> {formatDate(createdAt)}
        </p>
        <p className="text-base-content opacity-80 flex-grow">
          {summary}
        </p>
        <div className={`card-actions justify-end mt-4 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
          <Link to={`/posts/${_id}`} className="btn btn-primary">
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Post;