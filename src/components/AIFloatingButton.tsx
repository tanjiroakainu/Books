import { useState, useEffect } from 'react';
import { Book } from '../types';

const AIFloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
      setBooks(JSON.parse(storedBooks));
    }
  }, []);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const categories = Array.from(new Set(books.map(book => book.category)));
  const filteredBooks = selectedCategory 
    ? books.filter(book => book.category === selectedCategory)
    : books;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 bg-gradient-to-r from-crystal-blue to-frost-blue text-white rounded-full w-14 h-14 sm:w-16 sm:h-16 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110"
        aria-label="AI Assistant"
      >
        <svg
          className="w-6 h-6 sm:w-8 sm:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
        {!isOpen && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            !
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 sm:bottom-24 right-2 sm:right-6 z-50 w-[calc(100vw-1rem)] sm:w-80 md:w-96 max-h-[500px] glass-card shadow-2xl rounded-xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-crystal-blue to-frost-blue text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              <h3 className="font-semibold text-lg">AI Assistant</h3>
            </div>
            <button
              onClick={toggleChat}
              className="text-white hover:text-gray-200 transition-colors"
              aria-label="Close"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="space-y-4">
              {/* Category Selection */}
              <div className="bg-frosted-ash/50 rounded-lg p-4">
                <h4 className="font-semibold text-glass-carbon mb-3">Browse Books by Category</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      selectedCategory === null
                        ? 'bg-crystal-blue text-white'
                        : 'bg-white/50 text-glass-carbon hover:bg-white/70'
                    }`}
                  >
                    All ({books.length})
                  </button>
                  {categories.map((category) => {
                    const count = books.filter(b => b.category === category).length;
                    return (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          selectedCategory === category
                            ? 'bg-crystal-blue text-white'
                            : 'bg-white/50 text-glass-carbon hover:bg-white/70'
                        }`}
                      >
                        {category} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Book List */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {filteredBooks.length === 0 ? (
                  <p className="text-sm text-cold-gem text-center py-4">No books available</p>
                ) : (
                  filteredBooks.map((book) => (
                    <div key={book.id} className="bg-white/50 rounded-lg p-3 border border-crystal-grey/20">
                      <h5 className="font-semibold text-glass-carbon text-sm mb-1">{book.title}</h5>
                      <p className="text-xs text-cold-gem mb-1">by {book.author}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          book.availableCopies > 0
                            ? 'bg-emerald-100/80 text-emerald-800'
                            : 'bg-red-100/80 text-red-800'
                        }`}>
                          {book.availableCopies > 0 ? 'Available' : 'Unavailable'}
                        </span>
                        <span className="text-xs text-chill-facet">
                          {book.availableCopies}/{book.totalCopies} copies
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Quick Info */}
              <div className="bg-crystal-blue/10 rounded-lg p-4">
                <h4 className="font-semibold text-glass-carbon mb-2 text-sm">Quick Info</h4>
                <div className="text-xs text-cold-gem space-y-1">
                  <p><strong>Total Books:</strong> {books.length}</p>
                  <p><strong>Categories:</strong> {categories.length}</p>
                  <p><strong>Available:</strong> {books.filter(b => b.availableCopies > 0).length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIFloatingButton;
