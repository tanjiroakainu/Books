import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../types';
import AIFloatingButton from '../components/AIFloatingButton';

const Home = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = () => {
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
      setBooks(JSON.parse(storedBooks));
    } else {
      // Initialize with sample books if none exist
      const storedCategories = localStorage.getItem('categories');
      let categoryNames = ['Programming', 'Software Engineering', 'Web Development'];
      if (storedCategories) {
        const cats = JSON.parse(storedCategories);
        categoryNames = cats.map((c: { name: string }) => c.name);
      }
      
      const sampleBooks: Book[] = [
        {
          id: '1',
          title: 'Introduction to React',
          author: 'John Doe',
          isbn: '978-0-123456-78-9',
          category: categoryNames[0] || 'Programming',
          available: true,
          totalCopies: 5,
          availableCopies: 3,
        },
        {
          id: '2',
          title: 'TypeScript Handbook',
          author: 'Jane Smith',
          isbn: '978-0-987654-32-1',
          category: categoryNames[0] || 'Programming',
          available: true,
          totalCopies: 3,
          availableCopies: 2,
        },
        {
          id: '3',
          title: 'Clean Code',
          author: 'Robert Martin',
          isbn: '978-0-112233-44-5',
          category: categoryNames[1] || 'Software Engineering',
          available: true,
          totalCopies: 4,
          availableCopies: 1,
        },
        {
          id: '4',
          title: 'JavaScript: The Definitive Guide',
          author: 'David Flanagan',
          isbn: '978-0-149195-20-2',
          category: categoryNames[0] || 'Programming',
          available: true,
          totalCopies: 6,
          availableCopies: 4,
        },
        {
          id: '5',
          title: 'Design Patterns',
          author: 'Gang of Four',
          isbn: '978-0-201633-61-7',
          category: categoryNames[1] || 'Software Engineering',
          available: true,
          totalCopies: 3,
          availableCopies: 2,
        },
        {
          id: '6',
          title: 'HTML & CSS: Design and Build Websites',
          author: 'Jon Duckett',
          isbn: '978-1-118008-18-8',
          category: categoryNames[2] || 'Web Development',
          available: true,
          totalCopies: 4,
          availableCopies: 3,
        },
      ];
      localStorage.setItem('books', JSON.stringify(sampleBooks));
      setBooks(sampleBooks);
    }
  };

  const filteredBooks = useMemo(() => {
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [books, searchTerm]);

  // Group books by category
  const booksByCategory = useMemo(() => {
    return filteredBooks.reduce((acc, book) => {
      if (!acc[book.category]) {
        acc[book.category] = [];
      }
      acc[book.category].push(book);
      return acc;
    }, {} as Record<string, Book[]>);
  }, [filteredBooks]);

  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <nav className="glass-effect border-b border-white/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link to="/" className="text-xl sm:text-2xl font-bold text-glass-carbon text-center sm:text-left">
              Library Management System
            </Link>
            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                to="/login"
                className="ice-button font-semibold text-sm sm:text-base px-4 py-2"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="frost-button font-semibold text-sm sm:text-base px-4 py-2"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-glass-carbon mb-4 px-4">
            Welcome to Our Library
          </h1>
          <p className="text-lg sm:text-xl text-cold-gem mb-6 px-4">
            Discover and explore our extensive collection of books
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
            <input
              type="text"
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 sm:px-6 py-3 sm:py-4 border border-crystal-grey/30 rounded-xl focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm text-glass-carbon placeholder-cold-gem text-sm sm:text-base"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
            <Link
              to="/register"
              className="frost-button font-semibold px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="ice-button font-semibold px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Books Display Section */}
        {Object.keys(booksByCategory).length > 0 ? (
          <div className="space-y-10 mb-12">
            {Object.entries(booksByCategory).map(([category, categoryBooks]) => (
              <div key={category}>
                <h2 className="text-2xl sm:text-3xl font-semibold text-glass-carbon mb-4 sm:mb-6 border-b-2 border-crystal-blue pb-2 sm:pb-3 px-4 sm:px-0">
                  {category}
                  <span className="text-base sm:text-lg font-normal text-cold-gem ml-2 sm:ml-3">
                    ({categoryBooks.length} {categoryBooks.length === 1 ? 'book' : 'books'})
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-0">
                  {categoryBooks.map((book) => (
                    <div
                      key={book.id}
                      className="glass-card group"
                    >
                      <div className="mb-4">
                        <h3 className="text-xl font-semibold text-glass-carbon mb-2 group-hover:text-crystal-blue transition-colors">
                          {book.title}
                        </h3>
                        <p className="text-cold-gem mb-1">
                          <span className="font-medium">Author:</span> {book.author}
                        </p>
                        <p className="text-chill-facet text-sm mb-2">
                          <span className="font-medium">ISBN:</span> {book.isbn}
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            book.availableCopies > 0
                              ? 'bg-emerald-100/80 text-emerald-800'
                              : 'bg-red-100/80 text-red-800'
                          }`}>
                            {book.availableCopies > 0 ? 'Available' : 'Unavailable'}
                          </span>
                          <span className="text-sm text-cold-gem">
                            {book.availableCopies} / {book.totalCopies} copies
                          </span>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-crystal-grey/20">
                        <p className="text-xs sm:text-sm text-chill-facet mb-3">
                          Sign in to borrow this book
                        </p>
                        <Link
                          to="/login"
                          className="block w-full text-center frost-button py-2 text-xs sm:text-sm"
                        >
                          Login to Borrow
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card text-center py-12 mb-12">
            <p className="text-cold-gem text-lg">
              {searchTerm ? 'No books found matching your search.' : 'No books available in the library yet.'}
            </p>
          </div>
        )}

        {/* Information Section */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-glass-carbon mb-4 sm:mb-6">
              How to Use the System
            </h2>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="border-l-4 border-crystal-blue pl-3 sm:pl-4">
                <h3 className="text-lg sm:text-xl font-semibold text-glass-carbon mb-2">
                  For Students
                </h3>
                <ul className="list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base text-cold-gem">
                  <li>Register for a new account using your email and personal information</li>
                  <li>Login with your credentials to access the student dashboard</li>
                  <li>Browse available books in the library catalog</li>
                  <li>Borrow books and view your borrowing history</li>
                  <li>Return books when you're done reading</li>
                  <li>View your current borrowed books and due dates</li>
                </ul>
              </div>

              <div className="border-l-4 border-frost-blue pl-3 sm:pl-4">
                <h3 className="text-lg sm:text-xl font-semibold text-glass-carbon mb-2">
                  For Administrators
                </h3>
                <ul className="list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base text-cold-gem">
                  <li>Login with admin credentials (admin@gmail.com / admin123)</li>
                  <li>Manage the library book catalog - add, edit, and delete books</li>
                  <li>Create and manage book categories</li>
                  <li>View all borrowing records and track book availability</li>
                  <li>Monitor student borrowing activities</li>
                  <li>Update book information and manage inventory</li>
                  <li>Process book returns and manage due dates</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="glass-card mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-glass-carbon mb-4 sm:mb-6">
              Quick Start
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="glass-card">
                <h3 className="text-lg sm:text-xl font-semibold text-glass-carbon mb-3">
                  New Student?
                </h3>
                <p className="text-sm sm:text-base text-cold-gem mb-4">
                  Create your account to start borrowing books from the library.
                </p>
                <Link
                  to="/register"
                  className="inline-block frost-button font-semibold text-sm sm:text-base"
                >
                  Register Now
                </Link>
              </div>

              <div className="glass-card">
                <h3 className="text-lg sm:text-xl font-semibold text-glass-carbon mb-3">
                  Already Have an Account?
                </h3>
                <p className="text-sm sm:text-base text-cold-gem mb-4">
                  Login to access your dashboard and manage your books.
                </p>
                <Link
                  to="/login"
                  className="inline-block ice-button font-semibold text-sm sm:text-base"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>

          <div className="glass-card border-l-4 border-crystal-blue p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-glass-carbon mb-2">
              Demo Credentials
            </h3>
            <div className="text-xs sm:text-sm text-cold-gem space-y-1">
              <p><strong>Admin:</strong> admin@gmail.com / admin123</p>
              <p><strong>Student:</strong> student@gmail.com / student123</p>
            </div>
          </div>

          {/* Developer Credit */}
          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-xs sm:text-sm text-chill-facet">
              Developed by <span className="font-semibold text-glass-carbon">Raminder Jangao</span>
            </p>
          </div>
        </div>
      </div>

      {/* AI Floating Button */}
      <AIFloatingButton />
    </div>
  );
};

export default Home;
