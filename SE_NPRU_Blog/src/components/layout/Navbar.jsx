import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth.mock';
import Swal from 'sweetalert2';

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();
  const isAuthenticated = authService.isAuthenticated();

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
        authService.logout();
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

  const guestMenuItems = [
    { link: "/login", label: "Login", shortLabel: "Login", className: "btn btn-xs sm:btn-sm btn-primary" },
    { link: "/register", label: "Register", shortLabel: "Register", className: "btn btn-xs sm:btn-sm btn-secondary" },
  ];

  const authenticatedMenuItems = [
    { link: "/posts/create", label: "Create new post", shortLabel: "Create", className: "btn btn-xs sm:btn-sm btn-success" },
  ];

  const menuItems = isAuthenticated ? authenticatedMenuItems : guestMenuItems;

  return (
    <nav className="navbar bg-base-300 shadow-lg">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-sm sm:text-lg md:text-xl font-bold text-white">
            <span className="hidden sm:inline">SE NPRU Blog</span>
            <span className="sm:hidden">SE Blog</span>
          </Link>
        </div>
        
        <div className="flex-none ml-auto">
          <ul className="menu menu-horizontal px-0 sm:px-1 gap-1 sm:gap-2">
            {menuItems.map((item) => (
              <li key={item.link}>
                <Link to={item.link} className={item.className}>
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.shortLabel}</span>
                </Link>
              </li>
            ))}
            {isAuthenticated && (
              <li>
                <button 
                  onClick={handleLogout} 
                  className="btn btn-xs sm:btn-sm btn-error"
                >
                  <span className="hidden sm:inline">Logout ({currentUser?.username})</span>
                  <span className="sm:hidden">Logout</span>
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;