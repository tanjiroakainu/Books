import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate('/');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full glass-card">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-glass-carbon mb-2">Login</h1>
          <p className="text-sm sm:text-base text-cold-gem">Access your library account</p>
        </div>

        {/* Admin Credentials Highlight */}
        <div className="bg-gradient-to-r from-crystal-blue/20 to-frost-blue/20 border-l-4 border-crystal-blue p-4 mb-6 rounded-lg">
          <h3 className="text-sm font-semibold text-glass-carbon mb-2">Admin Login:</h3>
          <p className="text-xs sm:text-sm text-cold-gem">
            <strong>Email:</strong> admin@gmail.com<br />
            <strong>Password:</strong> admin123
          </p>
        </div>

        {error && (
          <div className="bg-red-100/80 backdrop-blur-sm border border-red-300/50 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-glass-carbon mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-glass-carbon mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full frost-button py-2 sm:py-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-sm sm:text-base text-cold-gem">
            Don't have an account?{' '}
            <Link to="/register" className="text-crystal-blue hover:text-frost-blue font-semibold">
              Register here
            </Link>
          </p>
        </div>

        <div className="mt-4 sm:mt-6 text-center">
          <Link to="/" className="text-xs sm:text-sm text-cold-gem hover:text-glass-carbon">
            ← Back to Home
          </Link>
        </div>

        {/* Developer Credit */}
        <div className="mt-6 pt-4 border-t border-crystal-grey/20 text-center">
          <p className="text-xs text-chill-facet">
            Developed by <span className="font-semibold text-glass-carbon">Raminder Jangao</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
