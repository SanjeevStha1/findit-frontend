import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Bell, User, LogOut, Search, PlusCircle } from 'lucide-react';
import { isLoggedIn, logout } from '../api';

function Layout({ children }) {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-gray-900">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
              <MapPin size={20} />
            </span>
            FindIt
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/browse" className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center gap-1.5">
              <Search size={16} /> Browse
            </Link>
            {loggedIn && (
              <>
                <Link to="/report" className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center gap-1.5">
                  <PlusCircle size={16} /> Report
                </Link>
                <Link to="/notifications" className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center gap-1.5">
                  <Bell size={16} /> Notifications
                </Link>
                <Link to="/claims/received" className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all">
                  Claims Inbox
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {loggedIn ? (
              <>
                <Link to="/dashboard" className="p-2 rounded-full hover:bg-gray-100 transition-all text-gray-600">
                  <User size={20} />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full hover:bg-gray-100 transition-all text-gray-600"
                  title="Log out"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-200 transition-all hover:scale-105"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8">{children}</main>
    </div>
  );
}

export default Layout;