import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import Swal from 'sweetalert2';
import { UserContext } from '../../context/user.context.jsx';

const Navbar = () => {
  const navigate = useNavigate();
  const { userInfo, logout } = useContext(UserContext);

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        logout();
        Swal.fire({
          title: 'Logged out!',
          text: 'You have been logged out successfully.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
        navigate('/');
      }
    });
  };

  return (
    <nav className="navbar bg-base-300 shadow-lg">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-sm sm:text-lg md:text-xl font-bold text-white">
            <span className="hidden sm:inline">SE NPRU Blog</span>
            <span className="sm:hidden">SE Blog</span>
          </Link>
        </div>
        
        {/* Show when user is logged in */}
        {userInfo?.accessToken ? (
          <div className="navbar-end space-x-2">
            <Link className="btn" to="/posts/create">
              create a new post
            </Link>
            <button className="btn" onClick={handleLogout}>
              Logout ({userInfo?.username})
            </button>
          </div>
        ) : (
          /* Show when user is NOT logged in */
          <div className="navbar-end space-x-2">
            <Link className="btn" to="/login">
              Login
            </Link>
            <Link className="btn" to="/register">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;