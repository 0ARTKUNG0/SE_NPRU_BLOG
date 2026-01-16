import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/authentication.service';
import Swal from 'sweetalert2';
import { UserContext } from '../context/user.context.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { setUserInfo } = useContext(UserContext);
  const [user, setUser] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await AuthService.login(user.username, user.password);
      if (response.status === 200) {
        setUserInfo({ id: response.data.id, username: response.data.username, accessToken: response.data.accessToken });
        await Swal.fire({
          title: 'Welcome!',
          text: `Login successful! Welcome back, ${user.username}`,
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
        navigate('/');
      }
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Login failed',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
        <div className="card w-full max-w-md bg-base-100 shadow-xl">
          <div className="card-body p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary">
              Login
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Username</span>
                </label>
                <input
                  type="text"
                  name="username"
                  value={user.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Password */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Password</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={user.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="form-control mt-6">
                <button
                  type="submit"
                  className={`btn btn-primary w-full ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? 'Logging in...' : 'Login'}
                </button>
              </div>
            </form>

            {/* Register Link */}
            <div className="text-center mt-4">
              <p className="text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="link link-primary font-semibold">
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Login;
