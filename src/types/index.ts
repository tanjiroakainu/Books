export type UserRole = 'student' | 'admin';

export interface User {
  email: string;
  role: UserRole;
  name?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  available: boolean;
  totalCopies: number;
  availableCopies: number;
}

export interface Borrowing {
  id: string;
  bookId: string;
  bookTitle: string;
  studentEmail: string;
  borrowDate: string;
  returnDate: string | null;
  dueDate: string;
  status: 'borrowed' | 'returned';
  approvalStatus: 'pending' | 'approved' | 'rejected';
  adminApprovedDate: string | null;
  adminRejectedDate: string | null;
  adminNotes: string | null;
}

export interface UserData {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}
