// Mock Authentication Service (Frontend Only - No Backend)
// Stores user data in localStorage

const AUTH_STORAGE_KEY = 'se_npru_blog_auth_user';

export const authService = {
  // Get current logged-in user
  getCurrentUser() {
    const userJson = localStorage.getItem(AUTH_STORAGE_KEY);
    return userJson ? JSON.parse(userJson) : null;
  },

  // Check if user is logged in
  isAuthenticated() {
    return this.getCurrentUser() !== null;
  },

  // Mock login
  login(username, password) {
    // Simulate validation (frontend only)
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    // Create mock user object
    const user = {
      id: Date.now().toString(),
      username: username,
      loginAt: new Date().toISOString()
    };

    // Save to localStorage
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  // Mock register
  register(username, password) {
    // Simulate validation
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    if (username.length < 3) {
      throw new Error('Username must be at least 3 characters');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Auto-login after registration
    return this.login(username, password);
  },

  // Logout
  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
};
