import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/authentication.service';
import Swal from 'sweetalert2';

const Register = () => {
  const navigate = useNavigate();
  const [user , setUser] = useState({
    username: '',
    password: '',
    confirmPassword: ''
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
      // Validate passwords match
      if (user.password !== user.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      const response = await AuthService.register(user.username, user.password);
      if (response.status === 200) {
        Swal.fire({
          title: 'Success!',
          text: `Registration successful! Welcome, ${user.username}`,
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
        navigate('/login');
      }
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Registration failed',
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
              Register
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
                  placeholder="Choose a username"
                  className="input input-bordered w-full"
                  required
                  minLength={3}
                />
                <label className="label">
                  <span className="label-text-alt">At least 3 characters</span>
                </label>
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
                  placeholder="Choose a password"
                  className="input input-bordered w-full"
                  required
                  minLength={6}
                />
                <label className="label">
                  <span className="label-text-alt">At least 6 characters</span>
                </label>
              </div>

              {/* Confirm Password */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Confirm Password</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={user.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="form-control mt-6">
                <button
                  type="submit"
                  className={`btn btn-secondary w-full ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? 'Registering...' : 'Register'}
                </button>
              </div>
            </form>

            {/* Login Link */}
            <div className="text-center mt-4">
              <p className="text-sm">
                Already have an account?{' '}
                <Link to="/login" className="link link-primary font-semibold">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Register;
