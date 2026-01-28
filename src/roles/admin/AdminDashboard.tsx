import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Book, Borrowing, UserData, UserRole, Category } from '../../types';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
  const [users, setUsers] = useState<UserData[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeTab, setActiveTab] = useState<'books' | 'borrowings' | 'users' | 'categories'>('books');
  const [showAddBook, setShowAddBook] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState<UserData | null>(null);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [bookFormData, setBookFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: 1,
  });
  const [userFormData, setUserFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'student' as UserRole,
  });
  const [categoryFormData, setCategoryFormData] = useState({
    name: '',
    description: '',
  });

  useEffect(() => {
    loadCategories();
    loadBooks();
    loadBorrowings();
    loadUsers();
  }, []);

  const loadCategories = () => {
    const storedCategories = localStorage.getItem('categories');
    if (storedCategories) {
      setCategories(JSON.parse(storedCategories));
    } else {
      // Initialize with sample categories
      const sampleCategories: Category[] = [
        {
          id: '1',
          name: 'Programming',
          description: 'Books about programming languages and software development',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Software Engineering',
          description: 'Books about software engineering practices and methodologies',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Web Development',
          description: 'Books about web development technologies and frameworks',
          createdAt: new Date().toISOString(),
        },
        {
          id: '4',
          name: 'Data Science',
          description: 'Books about data science, machine learning, and analytics',
          createdAt: new Date().toISOString(),
        },
        {
          id: '5',
          name: 'Computer Science',
          description: 'Books about computer science fundamentals and theory',
          createdAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem('categories', JSON.stringify(sampleCategories));
      setCategories(sampleCategories);
    }
  };

  const loadUsers = () => {
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]') as Array<Partial<UserData> & { email: string; password: string }>;
    // Convert to UserData format
    const usersData: UserData[] = registeredUsers.map((u, index: number) => ({
      id: u.id || `user-${index}`,
      email: u.email,
      password: u.password,
      name: u.name || '',
      role: u.role || 'student',
      createdAt: u.createdAt || new Date().toISOString(),
    }));
    setUsers(usersData);
  };

  const loadBooks = () => {
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
      setBooks(JSON.parse(storedBooks));
    } else {
      // Initialize with sample books - load categories first to get category names
      const storedCategories = localStorage.getItem('categories');
      let categoryNames = ['Programming', 'Software Engineering', 'Web Development'];
      if (storedCategories) {
        const cats = JSON.parse(storedCategories) as Category[];
        categoryNames = cats.map(c => c.name);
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

  const loadBorrowings = () => {
    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    // Migrate old borrowings to include approvalStatus
    const migratedBorrowings = allBorrowings.map((b: Borrowing) => ({
      ...b,
      approvalStatus: b.approvalStatus || (b.status === 'borrowed' ? 'approved' : 'approved'),
      adminApprovedDate: b.adminApprovedDate || null,
      adminRejectedDate: b.adminRejectedDate || null,
      adminNotes: b.adminNotes || null,
    }));
    setBorrowings(migratedBorrowings);
    localStorage.setItem('borrowings', JSON.stringify(migratedBorrowings));
  };

  const handleAddBook = () => {
    setEditingBook(null);
    setBookFormData({
      title: '',
      author: '',
      isbn: '',
      category: '',
      totalCopies: 1,
    });
    setShowAddBook(true);
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setBookFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      totalCopies: book.totalCopies,
    });
    setShowAddBook(true);
  };

  const handleSaveBook = () => {
    if (!bookFormData.title || !bookFormData.author || !bookFormData.isbn || !bookFormData.category) {
      alert('Please fill in all fields');
      return;
    }

    if (editingBook) {
      // Update existing book
      const updatedBooks = books.map((book) =>
        book.id === editingBook.id
          ? {
              ...book,
              ...bookFormData,
              availableCopies: Math.min(book.availableCopies, bookFormData.totalCopies),
              available: Math.min(book.availableCopies, bookFormData.totalCopies) > 0,
            }
          : book
      );
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
      alert('Book updated successfully!');
    } else {
      // Add new book
      const newBook: Book = {
        id: Date.now().toString(),
        ...bookFormData,
        available: true,
        availableCopies: bookFormData.totalCopies,
      };
      const updatedBooks = [...books, newBook];
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
      alert('Book added successfully!');
    }

    setShowAddBook(false);
    setEditingBook(null);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setUserFormData({
      email: '',
      password: '',
      name: '',
      role: 'student',
    });
    setShowAddUser(true);
  };

  const handleEditUser = (userData: UserData) => {
    setEditingUser(userData);
    setUserFormData({
      email: userData.email,
      password: userData.password,
      name: userData.name,
      role: userData.role,
    });
    setShowAddUser(true);
  };

  const handleSaveUser = () => {
    if (!userFormData.email || !userFormData.password || !userFormData.name) {
      alert('Please fill in all fields');
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]') as Array<Partial<UserData> & { email: string; password: string }>;

    if (editingUser) {
      // Update existing user
      const updatedUsers = registeredUsers.map((u) =>
        u.email === editingUser.email
          ? {
              ...u,
              email: userFormData.email,
              password: userFormData.password,
              name: userFormData.name,
              role: userFormData.role,
            }
          : u
      );
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      alert('User updated successfully!');
    } else {
      // Check if email already exists
      const exists = registeredUsers.some((u) => u.email === userFormData.email);
      if (exists) {
        alert('Email already exists!');
        return;
      }

      // Add new user
      const newUser = {
        id: Date.now().toString(),
        email: userFormData.email,
        password: userFormData.password,
        name: userFormData.name,
        role: userFormData.role,
        createdAt: new Date().toISOString(),
      };
      registeredUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      alert('User added successfully!');
    }

    loadUsers();
    setShowAddUser(false);
    setEditingUser(null);
  };

  const handleDeleteUser = (userEmail: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]') as Array<{ email: string }>;
      const updatedUsers = registeredUsers.filter((u) => u.email !== userEmail);
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      loadUsers();
      alert('User deleted successfully!');
    }
  };

  const handleAddCategory = () => {
    setEditingCategory(null);
    setCategoryFormData({
      name: '',
      description: '',
    });
    setShowAddCategory(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryFormData({
      name: category.name,
      description: category.description || '',
    });
    setShowAddCategory(true);
  };

  const handleSaveCategory = () => {
    if (!categoryFormData.name.trim()) {
      alert('Please enter a category name');
      return;
    }

    const storedCategories = JSON.parse(localStorage.getItem('categories') || '[]') as Category[];

    if (editingCategory) {
      // Check if name already exists (excluding current category)
      const nameExists = storedCategories.some(
        (c) => c.name.toLowerCase() === categoryFormData.name.toLowerCase().trim() && c.id !== editingCategory.id
      );
      if (nameExists) {
        alert('Category name already exists!');
        return;
      }

      // Update existing category
      const updatedCategories = storedCategories.map((c) =>
        c.id === editingCategory.id
          ? {
              ...c,
              name: categoryFormData.name.trim(),
              description: categoryFormData.description.trim(),
            }
          : c
      );
      localStorage.setItem('categories', JSON.stringify(updatedCategories));
      
      // Update books that use this category
      const updatedBooks = books.map((b) =>
        b.category === editingCategory.name
          ? { ...b, category: categoryFormData.name.trim() }
          : b
      );
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
      
      alert('Category updated successfully!');
    } else {
      // Check if name already exists
      const nameExists = storedCategories.some(
        (c) => c.name.toLowerCase() === categoryFormData.name.toLowerCase().trim()
      );
      if (nameExists) {
        alert('Category name already exists!');
        return;
      }

      // Add new category
      const newCategory: Category = {
        id: Date.now().toString(),
        name: categoryFormData.name.trim(),
        description: categoryFormData.description.trim(),
        createdAt: new Date().toISOString(),
      };
      const updatedCategories = [...storedCategories, newCategory];
      localStorage.setItem('categories', JSON.stringify(updatedCategories));
      alert('Category added successfully!');
    }

    loadCategories();
    setShowAddCategory(false);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (categoryId: string) => {
    const category = categories.find((c) => c.id === categoryId);
    if (!category) return;

    // Check if any books use this category
    const booksUsingCategory = books.filter((b) => b.category === category.name);
    if (booksUsingCategory.length > 0) {
      alert(`Cannot delete category. ${booksUsingCategory.length} book(s) are using this category. Please reassign them first.`);
      return;
    }

    if (window.confirm('Are you sure you want to delete this category?')) {
      const storedCategories = JSON.parse(localStorage.getItem('categories') || '[]') as Category[];
      const updatedCategories = storedCategories.filter((c) => c.id !== categoryId);
      localStorage.setItem('categories', JSON.stringify(updatedCategories));
      loadCategories();
      alert('Category deleted successfully!');
    }
  };

  const handleDeleteBook = (bookId: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      const updatedBooks = books.filter((book) => book.id !== bookId);
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
      alert('Book deleted successfully!');
    }
  };

  const handleApproveBorrowing = () => {
    if (!approvingBorrowing || !dueDate) {
      alert('Please select a due date');
      return;
    }

    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    const updatedBorrowings = allBorrowings.map((b: Borrowing) =>
      b.id === approvingBorrowing.id
        ? {
            ...b,
            approvalStatus: 'approved' as const,
            status: 'borrowed' as const,
            dueDate: dueDate,
            adminApprovedDate: new Date().toISOString(),
          }
        : b
    );
    localStorage.setItem('borrowings', JSON.stringify(updatedBorrowings));

    // Update book availability
    const updatedBooks = books.map((b) =>
      b.id === approvingBorrowing.bookId
        ? { ...b, availableCopies: b.availableCopies - 1, available: b.availableCopies - 1 > 0 }
        : b
    );
    setBooks(updatedBooks);
    localStorage.setItem('books', JSON.stringify(updatedBooks));

    loadBorrowings();
    setApprovingBorrowing(null);
    setDueDate('');
    alert('Borrowing request approved successfully!');
  };

  const handleRejectBorrowing = () => {
    if (!rejectingBorrowing) {
      return;
    }

    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    const updatedBorrowings = allBorrowings.map((b: Borrowing) =>
      b.id === rejectingBorrowing.id
        ? {
            ...b,
            approvalStatus: 'rejected' as const,
            adminRejectedDate: new Date().toISOString(),
            adminNotes: rejectionNotes || null,
          }
        : b
    );
    localStorage.setItem('borrowings', JSON.stringify(updatedBorrowings));

    loadBorrowings();
    setRejectingBorrowing(null);
    setRejectionNotes('');
    alert('Borrowing request rejected.');
  };

  const handleReturnBook = (borrowing: Borrowing) => {
    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    const updatedBorrowings = allBorrowings.map((b: Borrowing) =>
      b.id === borrowing.id
        ? { ...b, status: 'returned' as const, returnDate: new Date().toISOString() }
        : b
    );
    localStorage.setItem('borrowings', JSON.stringify(updatedBorrowings));

    const updatedBooks = books.map((b) =>
      b.id === borrowing.bookId
        ? { ...b, availableCopies: b.availableCopies + 1, available: true }
        : b
    );
    setBooks(updatedBooks);
    localStorage.setItem('books', JSON.stringify(updatedBooks));

    loadBorrowings();
    alert('Book returned successfully!');
  };

  const pendingBorrowings = borrowings.filter((b) => b.approvalStatus === 'pending');
  const activeBorrowings = borrowings.filter((b) => b.status === 'borrowed' && b.approvalStatus === 'approved');
  const allBorrowings = borrowings;
  const [approvingBorrowing, setApprovingBorrowing] = useState<Borrowing | null>(null);
  const [rejectingBorrowing, setRejectingBorrowing] = useState<Borrowing | null>(null);
  const [dueDate, setDueDate] = useState('');
  const [rejectionNotes, setRejectionNotes] = useState('');

  // Chart data calculations
  const categoryDistribution = useMemo(() => {
    const categoryCounts: Record<string, number> = {};
    books.forEach((book) => {
      categoryCounts[book.category] = (categoryCounts[book.category] || 0) + 1;
    });
    return Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
  }, [books]);

  const borrowingTrends = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toISOString().split('T')[0];
    });

    return last7Days.map((date) => {
      const borrows = borrowings.filter(
        (b) => b.borrowDate.split('T')[0] === date
      ).length;
      const returns = borrowings.filter(
        (b) => b.returnDate && b.returnDate.split('T')[0] === date
      ).length;
      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        borrows,
        returns,
      };
    });
  }, [borrowings]);

  const userGrowth = useMemo(() => {
    const last6Months = Array.from({ length: 6 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (5 - i));
      return date.toISOString().slice(0, 7); // YYYY-MM
    });

    return last6Months.map((month) => {
      const count = users.filter((u) => u.createdAt.slice(0, 7) === month).length;
      return {
        month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short' }),
        users: count,
      };
    });
  }, [users]);

  const bookAvailability = useMemo(() => {
    const total = books.reduce((sum, b) => sum + b.totalCopies, 0);
    const available = books.reduce((sum, b) => sum + b.availableCopies, 0);
    const borrowed = total - available;
    return [
      { name: 'Available', value: available },
      { name: 'Borrowed', value: borrowed },
    ];
  }, [books]);

  const COLORS = ['#80CBC4', '#B2DFDB', '#E0F2F1', '#4DB6AC', '#26A69A', '#00897B'];

  return (
    <div className="min-h-screen">
      <nav className="glass-effect border-b border-white/30">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
          <h1 className="text-xl sm:text-2xl font-bold text-glass-carbon">Admin Dashboard</h1>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            <span className="text-sm sm:text-base text-cold-gem">Welcome, {user?.email}</span>
            <button
              onClick={logout}
              className="ice-button text-sm sm:text-base px-4 py-2 w-full sm:w-auto"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex gap-2 border-b border-crystal-grey/30 overflow-x-auto">
            <button
              onClick={() => setActiveTab('books')}
              className={`px-3 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'books'
                  ? 'border-b-2 border-crystal-blue text-crystal-blue'
                  : 'text-cold-gem hover:text-glass-carbon'
              }`}
            >
              Books
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-3 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'categories'
                  ? 'border-b-2 border-crystal-blue text-crystal-blue'
                  : 'text-cold-gem hover:text-glass-carbon'
              }`}
            >
              Categories ({categories.length})
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-3 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'users'
                  ? 'border-b-2 border-crystal-blue text-crystal-blue'
                  : 'text-cold-gem hover:text-glass-carbon'
              }`}
            >
              Users ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('borrowings')}
              className={`px-3 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'borrowings'
                  ? 'border-b-2 border-crystal-blue text-crystal-blue'
                  : 'text-cold-gem hover:text-glass-carbon'
              }`}
            >
              Borrowings ({pendingBorrowings.length > 0 ? `${pendingBorrowings.length} pending` : activeBorrowings.length})
            </button>
          </div>
        </div>

        {activeTab === 'books' && (
          <div>
            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="glass-card">
                <h3 className="text-lg font-semibold text-glass-carbon mb-4">Books by Category</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryDistribution.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="glass-card">
                <h3 className="text-lg font-semibold text-glass-carbon mb-4">Book Availability</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={bookAvailability}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {bookAvailability.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon">Book Catalog</h2>
              <button
                onClick={handleAddBook}
                className="frost-button font-semibold text-sm sm:text-base px-4 py-2 w-full sm:w-auto"
              >
                Add New Book
              </button>
            </div>

            {showAddBook && (
              <div className="glass-card mb-6">
                <h3 className="text-xl font-semibold text-glass-carbon mb-4">
                  {editingBook ? 'Edit Book' : 'Add New Book'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Title</label>
                    <input
                      type="text"
                      value={bookFormData.title}
                      onChange={(e) => setBookFormData({ ...bookFormData, title: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Book title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Author</label>
                    <input
                      type="text"
                      value={bookFormData.author}
                      onChange={(e) => setBookFormData({ ...bookFormData, author: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Author name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">ISBN</label>
                    <input
                      type="text"
                      value={bookFormData.isbn}
                      onChange={(e) => setBookFormData({ ...bookFormData, isbn: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="ISBN number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Category</label>
                    <select
                      value={bookFormData.category}
                      onChange={(e) => setBookFormData({ ...bookFormData, category: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      required
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {categories.length === 0 && (
                      <p className="text-sm text-red-600 mt-1">
                        No categories available. Please create a category first.
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Total Copies</label>
                    <input
                      type="number"
                      min="1"
                      value={bookFormData.totalCopies}
                      onChange={(e) => setBookFormData({ ...bookFormData, totalCopies: parseInt(e.target.value) || 1 })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleSaveBook}
                    className="frost-button"
                  >
                    {editingBook ? 'Update Book' : 'Add Book'}
                  </button>
                  <button
                    onClick={() => {
                      setShowAddBook(false);
                      setEditingBook(null);
                    }}
                    className="ice-button"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="glass-card"
                >
                  <h3 className="text-xl font-semibold text-glass-carbon mb-2">{book.title}</h3>
                  <p className="text-cold-gem mb-1">Author: {book.author}</p>
                  <p className="text-cold-gem mb-1">Category: {book.category}</p>
                  <p className="text-cold-gem mb-1">ISBN: {book.isbn}</p>
                  <p className="text-cold-gem mb-4">
                    Available: {book.availableCopies} / {book.totalCopies}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditBook(book)}
                      className="flex-1 frost-button py-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteBook(book.id)}
                      className="flex-1 bg-red-400/80 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-red-500/80 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            {/* Category Distribution Chart */}
            <div className="glass-card mb-8">
              <h3 className="text-lg font-semibold text-glass-carbon mb-4">Category Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0F2F1" />
                  <XAxis dataKey="name" stroke="#6B6B6B" />
                  <YAxis stroke="#6B6B6B" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #C0C0C0' }} />
                  <Legend />
                  <Bar dataKey="value" fill="#80CBC4" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-glass-carbon">Category Management</h2>
              <button
                onClick={handleAddCategory}
                className="frost-button font-semibold"
              >
                Add New Category
              </button>
            </div>

            {showAddCategory && (
              <div className="glass-card mb-6">
                <h3 className="text-xl font-semibold text-glass-carbon mb-4">
                  {editingCategory ? 'Edit Category' : 'Add New Category'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Category Name</label>
                    <input
                      type="text"
                      value={categoryFormData.name}
                      onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Category name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Description</label>
                    <input
                      type="text"
                      value={categoryFormData.description}
                      onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Category description (optional)"
                    />
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleSaveCategory}
                    className="frost-button"
                  >
                    {editingCategory ? 'Update Category' : 'Add Category'}
                  </button>
                  <button
                    onClick={() => {
                      setShowAddCategory(false);
                      setEditingCategory(null);
                    }}
                    className="ice-button"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {categories.length === 0 ? (
                <div className="col-span-full text-center py-8 text-cold-gem">
                  No categories found. Add a new category to get started.
                </div>
              ) : (
                categories.map((category) => (
                  <div
                    key={category.id}
                    className="glass-card"
                  >
                    <h3 className="text-xl font-semibold text-glass-carbon mb-2">{category.name}</h3>
                    {category.description && (
                      <p className="text-cold-gem mb-4 text-sm">{category.description}</p>
                    )}
                    <p className="text-chill-facet text-xs mb-4">
                      Created: {new Date(category.createdAt).toLocaleDateString()}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditCategory(category)}
                        className="flex-1 frost-button py-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="flex-1 bg-red-400/80 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-red-500/80 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            {/* User Growth Chart */}
            <div className="glass-card mb-8">
              <h3 className="text-lg font-semibold text-glass-carbon mb-4">User Growth (Last 6 Months)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={userGrowth}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#80CBC4" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#80CBC4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0F2F1" />
                  <XAxis dataKey="month" stroke="#6B6B6B" />
                  <YAxis stroke="#6B6B6B" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #C0C0C0' }} />
                  <Area type="monotone" dataKey="users" stroke="#80CBC4" fillOpacity={1} fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-glass-carbon">User Management</h2>
              <button
                onClick={handleAddUser}
                className="frost-button font-semibold"
              >
                Add New User
              </button>
            </div>

            {showAddUser && (
              <div className="glass-card mb-6">
                <h3 className="text-xl font-semibold text-glass-carbon mb-4">
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Full Name</label>
                    <input
                      type="text"
                      value={userFormData.name}
                      onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Email</label>
                    <input
                      type="email"
                      value={userFormData.email}
                      onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Email address"
                      disabled={!!editingUser}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Password</label>
                    <input
                      type="password"
                      value={userFormData.password}
                      onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                      placeholder="Password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-glass-carbon mb-2">Role</label>
                    <select
                      value={userFormData.role}
                      onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value as UserRole })}
                      className="w-full px-4 py-2 border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue bg-white/50 backdrop-blur-sm"
                    >
                      <option value="student">Student</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleSaveUser}
                    className="frost-button"
                  >
                    {editingUser ? 'Update User' : 'Add User'}
                  </button>
                  <button
                    onClick={() => {
                      setShowAddUser(false);
                      setEditingUser(null);
                    }}
                    className="ice-button"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

                <div className="glass-card overflow-hidden overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                <thead className="bg-frosted-ash/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Created</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-4 text-center text-cold-gem">
                        No users found. Add a new user to get started.
                      </td>
                    </tr>
                  ) : (
                    users.map((userData) => (
                      <tr key={userData.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                          {userData.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {userData.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              userData.role === 'admin'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {userData.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {new Date(userData.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditUser(userData)}
                              className="frost-button px-4 py-2"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteUser(userData.email)}
                              className="bg-red-400/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-red-500/80 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'borrowings' && (
          <div>
            {/* Pending Requests Section */}
            {pendingBorrowings.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon mb-4">
                  Pending Approval Requests ({pendingBorrowings.length})
                </h2>
                <div className="glass-card overflow-hidden overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-frosted-ash/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Book</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Student</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Request Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-crystal-grey/20">
                      {pendingBorrowings.map((borrowing) => (
                        <tr key={borrowing.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                            {borrowing.bookTitle}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {borrowing.studentEmail}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {new Date(borrowing.borrowDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <div className="flex gap-2">
                              <button
                                onClick={() => setApprovingBorrowing(borrowing)}
                                className="bg-emerald-400/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-emerald-500/80 transition-colors text-xs sm:text-sm"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => setRejectingBorrowing(borrowing)}
                                className="bg-red-400/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-red-500/80 transition-colors text-xs sm:text-sm"
                              >
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Approval Modal */}
            {approvingBorrowing && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="glass-card max-w-md w-full">
                  <h3 className="text-xl font-semibold text-glass-carbon mb-4">Approve Borrowing Request</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-cold-gem mb-2">
                        <strong>Book:</strong> {approvingBorrowing.bookTitle}
                      </p>
                      <p className="text-sm text-cold-gem mb-2">
                        <strong>Student:</strong> {approvingBorrowing.studentEmail}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-glass-carbon mb-2">
                        Due Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
                        required
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleApproveBorrowing}
                        className="flex-1 frost-button py-2 text-sm sm:text-base"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => {
                          setApprovingBorrowing(null);
                          setDueDate('');
                        }}
                        className="flex-1 ice-button py-2 text-sm sm:text-base"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Rejection Modal */}
            {rejectingBorrowing && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="glass-card max-w-md w-full">
                  <h3 className="text-xl font-semibold text-glass-carbon mb-4">Reject Borrowing Request</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-cold-gem mb-2">
                        <strong>Book:</strong> {rejectingBorrowing.bookTitle}
                      </p>
                      <p className="text-sm text-cold-gem mb-2">
                        <strong>Student:</strong> {rejectingBorrowing.studentEmail}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-glass-carbon mb-2">
                        Rejection Notes (Optional)
                      </label>
                      <textarea
                        value={rejectionNotes}
                        onChange={(e) => setRejectionNotes(e.target.value)}
                        className="w-full px-4 py-2 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
                        rows={3}
                        placeholder="Enter reason for rejection..."
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleRejectBorrowing}
                        className="flex-1 bg-red-400/80 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-red-500/80 transition-colors text-sm sm:text-base"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => {
                          setRejectingBorrowing(null);
                          setRejectionNotes('');
                        }}
                        className="flex-1 ice-button py-2 text-sm sm:text-base"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Borrowing Trends Chart */}
            <div className="glass-card mb-8">
              <h3 className="text-lg font-semibold text-glass-carbon mb-4">Borrowing Trends (Last 7 Days)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={borrowingTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0F2F1" />
                  <XAxis dataKey="date" stroke="#6B6B6B" />
                  <YAxis stroke="#6B6B6B" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #C0C0C0' }} />
                  <Legend />
                  <Line type="monotone" dataKey="borrows" stroke="#80CBC4" strokeWidth={2} name="Borrows" />
                  <Line type="monotone" dataKey="returns" stroke="#B2DFDB" strokeWidth={2} name="Returns" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon mb-4">All Borrowing Records</h2>
            {allBorrowings.length === 0 ? (
              <p className="text-cold-gem">No borrowing records found.</p>
            ) : (
                <div className="glass-card overflow-hidden overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                  <thead className="bg-frosted-ash/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Book</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Student</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Borrow Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Return Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Approval Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-crystal-grey/20">
                    {allBorrowings.map((borrowing) => (
                      <tr key={borrowing.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                          {borrowing.bookTitle}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {borrowing.studentEmail}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {new Date(borrowing.borrowDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {borrowing.dueDate ? new Date(borrowing.dueDate).toLocaleDateString() : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {borrowing.returnDate
                            ? new Date(borrowing.returnDate).toLocaleDateString()
                            : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              borrowing.status === 'borrowed'
                                ? 'bg-yellow-100/20 text-yellow-800'
                                : 'bg-emerald-100/20 text-emerald-800'
                            }`}
                          >
                            {borrowing.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              borrowing.approvalStatus === 'pending'
                                ? 'bg-yellow-100/80 text-yellow-800'
                                : borrowing.approvalStatus === 'approved'
                                ? 'bg-emerald-100/80 text-emerald-800'
                                : 'bg-red-100/80 text-red-800'
                            }`}
                          >
                            {borrowing.approvalStatus || 'pending'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {borrowing.status === 'borrowed' && borrowing.approvalStatus === 'approved' && (
                            <button
                              onClick={() => handleReturnBook(borrowing)}
                              className="bg-emerald-400/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-emerald-500/80 transition-colors text-xs sm:text-sm"
                            >
                              Mark Returned
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Developer Credit */}
        <div className="mt-8 pt-6 border-t border-crystal-grey/20 text-center">
          <p className="text-xs sm:text-sm text-chill-facet">
            Developed by <span className="font-semibold text-glass-carbon">Raminder Jangao</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
