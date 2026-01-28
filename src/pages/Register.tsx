import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const success = await register(email, password, name);
      if (success) {
        navigate('/');
      } else {
        setError('Email already exists. Please use a different email.');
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
          <h1 className="text-2xl sm:text-3xl font-bold text-glass-carbon mb-2">Student Registration</h1>
          <p className="text-sm sm:text-base text-cold-gem">Create your student account</p>
        </div>

        {error && (
          <div className="bg-red-100/80 backdrop-blur-sm border border-red-300/50 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-glass-carbon mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
              placeholder="Enter your full name"
            />
          </div>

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
              minLength={6}
              className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
              placeholder="Enter your password (min. 6 characters)"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-glass-carbon mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
              placeholder="Confirm your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full frost-button py-2 sm:py-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-sm sm:text-base text-cold-gem">
            Already have an account?{' '}
            <Link to="/login" className="text-crystal-blue hover:text-frost-blue font-semibold">
              Login here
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

export default Register;
