import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="card bg-base-100 shadow-xl max-w-md">
          <div className="card-body items-center text-center">
            <h1 className="text-9xl font-bold text-primary">404</h1>
            <h2 className="text-3xl font-bold mt-4">Page Not Found</h2>
            <p className="mt-4 text-base-content opacity-70">
              Oops! The page you are looking for doesn't exist or has been moved.
            </p>
            <div className="card-actions mt-6">
              <Link to="/" className="btn btn-primary">
                Go Back Home
              </Link>
            </div>
          </div>
        </div>
    </div>
  );
};

export default NotFound;
