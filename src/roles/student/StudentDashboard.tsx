import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Book, Borrowing } from '../../types';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'books' | 'borrowed'>('books');

  const loadBooks = useCallback(() => {
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
      setBooks(JSON.parse(storedBooks));
    } else {
      // Initialize with sample books
      const sampleBooks: Book[] = [
        {
          id: '1',
          title: 'Introduction to React',
          author: 'John Doe',
          isbn: '978-0-123456-78-9',
          category: 'Programming',
          available: true,
          totalCopies: 5,
          availableCopies: 3,
        },
        {
          id: '2',
          title: 'TypeScript Handbook',
          author: 'Jane Smith',
          isbn: '978-0-987654-32-1',
          category: 'Programming',
          available: true,
          totalCopies: 3,
          availableCopies: 2,
        },
        {
          id: '3',
          title: 'Clean Code',
          author: 'Robert Martin',
          isbn: '978-0-112233-44-5',
          category: 'Software Engineering',
          available: true,
          totalCopies: 4,
          availableCopies: 1,
        },
      ];
      localStorage.setItem('books', JSON.stringify(sampleBooks));
      setBooks(sampleBooks);
    }
  }, []);

  const loadBorrowings = useCallback(() => {
    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    // Migrate old borrowings to include approvalStatus
    const migratedBorrowings = allBorrowings.map((b: Borrowing) => ({
      ...b,
      approvalStatus: b.approvalStatus || (b.status === 'borrowed' ? 'approved' : 'approved'),
      adminApprovedDate: b.adminApprovedDate || null,
      adminRejectedDate: b.adminRejectedDate || null,
      adminNotes: b.adminNotes || null,
    }));
    const studentBorrowings = migratedBorrowings.filter(
      (b: Borrowing) => b.studentEmail === user?.email
    );
    setBorrowings(studentBorrowings);
  }, [user?.email]);

  useEffect(() => {
    loadBooks();
    loadBorrowings();
  }, [loadBooks, loadBorrowings]);

  const borrowBook = (book: Book) => {
    if (book.availableCopies === 0) {
      alert('This book is not available');
      return;
    }

    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    const activeBorrowings = allBorrowings.filter(
      (b: Borrowing) => b.studentEmail === user?.email && (b.status === 'borrowed' || (b.approvalStatus === 'pending'))
    );

    if (activeBorrowings.length >= 5) {
      alert('You can only borrow up to 5 books at a time');
      return;
    }

    // Check if there's already a pending request for this book
    const existingPending = allBorrowings.find(
      (b: Borrowing) => b.bookId === book.id && b.studentEmail === user?.email && b.approvalStatus === 'pending'
    );

    if (existingPending) {
      alert('You already have a pending request for this book');
      return;
    }

    const newBorrowing: Borrowing = {
      id: Date.now().toString(),
      bookId: book.id,
      bookTitle: book.title,
      studentEmail: user?.email || '',
      borrowDate: new Date().toISOString(),
      returnDate: null,
      dueDate: '', // Will be set by admin when approving
      status: 'borrowed', // Will be set to 'borrowed' when approved
      approvalStatus: 'pending',
      adminApprovedDate: null,
      adminRejectedDate: null,
      adminNotes: null,
    };

    allBorrowings.push(newBorrowing);
    localStorage.setItem('borrowings', JSON.stringify(allBorrowings));

    // Don't update book availability until approved
    loadBorrowings();
    alert('Book borrowing request submitted! Waiting for admin approval.');
  };

  const returnBook = (borrowing: Borrowing) => {
    const allBorrowings = JSON.parse(localStorage.getItem('borrowings') || '[]');
    const updatedBorrowings = allBorrowings.map((b: Borrowing) =>
      b.id === borrowing.id
        ? { ...b, status: 'returned' as const, returnDate: new Date().toISOString() }
        : b
    );
    localStorage.setItem('borrowings', JSON.stringify(updatedBorrowings));

    // Update book availability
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

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group books by category
  const booksByCategory = filteredBooks.reduce((acc, book) => {
    if (!acc[book.category]) {
      acc[book.category] = [];
    }
    acc[book.category].push(book);
    return acc;
  }, {} as Record<string, Book[]>);

  const pendingBorrowings = borrowings.filter((b) => b.approvalStatus === 'pending');
  const activeBorrowings = borrowings.filter((b) => b.status === 'borrowed' && b.approvalStatus === 'approved');
  const pastBorrowings = borrowings.filter((b) => b.status === 'returned');
  const rejectedBorrowings = borrowings.filter((b) => b.approvalStatus === 'rejected');

  return (
    <div className="min-h-screen">
      <nav className="glass-effect border-b border-white/30">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
          <h1 className="text-xl sm:text-2xl font-bold text-glass-carbon">Student Dashboard</h1>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
            <span className="text-sm sm:text-base text-cold-gem">Welcome, {user?.name || user?.email}</span>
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
              className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'books'
                  ? 'border-b-2 border-crystal-blue text-crystal-blue'
                  : 'text-cold-gem hover:text-glass-carbon'
              }`}
            >
              Browse Books
            </button>
            <button
              onClick={() => setActiveTab('borrowed')}
              className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'borrowed'
                  ? 'border-b-2 border-crystal-blue text-crystal-blue'
                  : 'text-cold-gem hover:text-glass-carbon'
              }`}
            >
              My Borrowings ({activeBorrowings.length})
            </button>
          </div>
        </div>

        {activeTab === 'books' && (
          <div>
            <div className="mb-6">
              <input
                type="text"
                placeholder="Search books..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base border border-crystal-grey/30 rounded-lg focus:ring-2 focus:ring-crystal-blue focus:border-transparent bg-white/50 backdrop-blur-sm"
              />
            </div>

            {Object.keys(booksByCategory).length === 0 ? (
              <div className="text-center py-8 text-cold-gem">
                {searchTerm ? 'No books found matching your search.' : 'No books available.'}
              </div>
            ) : (
              <div className="space-y-8">
                {Object.entries(booksByCategory).map(([category, categoryBooks]) => (
                  <div key={category}>
                    <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon mb-4 border-b-2 border-crystal-blue pb-2 px-4 sm:px-0">
                      {category}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      {categoryBooks.map((book) => (
                        <div
                          key={book.id}
                          className="glass-card"
                        >
                          <h3 className="text-xl font-semibold text-glass-carbon mb-2">{book.title}</h3>
                          <p className="text-cold-gem mb-1">Author: {book.author}</p>
                          <p className="text-cold-gem mb-1">ISBN: {book.isbn}</p>
                          <p className="text-cold-gem mb-4">
                            Available: {book.availableCopies} / {book.totalCopies}
                          </p>
                          <button
                            onClick={() => borrowBook(book)}
                            disabled={book.availableCopies === 0}
                            className={`w-full py-2 rounded-lg font-semibold transition-colors ${
                              book.availableCopies > 0
                                ? 'frost-button'
                                : 'bg-gray-300/80 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            {book.availableCopies > 0 ? 'Borrow Book' : 'Not Available'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'borrowed' && (
          <div className="space-y-6">
            {/* Pending Requests */}
            {pendingBorrowings.length > 0 && (
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon mb-4">Pending Requests ({pendingBorrowings.length})</h2>
                <div className="glass-card overflow-hidden overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-frosted-ash/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Book</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Request Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-crystal-grey/20">
                      {pendingBorrowings.map((borrowing) => (
                        <tr key={borrowing.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                            {borrowing.bookTitle}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {new Date(borrowing.borrowDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100/80 text-yellow-800">
                              Pending Approval
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Rejected Requests */}
            {rejectedBorrowings.length > 0 && (
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon mb-4">Rejected Requests ({rejectedBorrowings.length})</h2>
                <div className="glass-card overflow-hidden overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-frosted-ash/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Book</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Request Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Rejected Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-crystal-grey/20">
                      {rejectedBorrowings.map((borrowing) => (
                        <tr key={borrowing.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                            {borrowing.bookTitle}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {new Date(borrowing.borrowDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {borrowing.adminRejectedDate ? new Date(borrowing.adminRejectedDate).toLocaleDateString() : '-'}
                          </td>
                          <td className="px-6 py-4 text-sm text-cold-gem">
                            {borrowing.adminNotes || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-glass-carbon mb-4">Currently Borrowed ({activeBorrowings.length})</h2>
              {activeBorrowings.length === 0 ? (
                <p className="text-cold-gem">You have no active borrowings.</p>
              ) : (
                  <div className="glass-card overflow-hidden overflow-x-auto">
                      <table className="w-full min-w-[600px]">
                    <thead className="bg-frosted-ash/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Book</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Borrow Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Due Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-crystal-grey/20">
                      {activeBorrowings.map((borrowing) => (
                        <tr key={borrowing.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                          {borrowing.bookTitle}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {new Date(borrowing.borrowDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                          {new Date(borrowing.dueDate).toLocaleDateString()}
                        </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button
                              onClick={() => returnBook(borrowing)}
                              className="bg-emerald-400/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-emerald-500/80 transition-colors"
                            >
                              Return
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-glass-carbon mb-4">Borrowing History</h2>
              {pastBorrowings.length === 0 ? (
                <p className="text-cold-gem">You have no past borrowings.</p>
              ) : (
                  <div className="glass-card overflow-hidden overflow-x-auto">
                      <table className="w-full min-w-[600px]">
                    <thead className="bg-frosted-ash/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Book</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Borrow Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-glass-carbon uppercase">Return Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-crystal-grey/20">
                      {pastBorrowings.map((borrowing) => (
                        <tr key={borrowing.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-glass-carbon">
                            {borrowing.bookTitle}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {new Date(borrowing.borrowDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-cold-gem">
                            {borrowing.returnDate
                              ? new Date(borrowing.returnDate).toLocaleDateString()
                              : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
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

export default StudentDashboard;
