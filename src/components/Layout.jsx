import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Bell, User, LogOut, Search, PlusCircle } from 'lucide-react';
import { isLoggedIn, logout, getNotifications } from '../api';

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedIn = isLoggedIn();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!loggedIn) {
      setUnreadCount(0);
      return;
    }
    getNotifications().then((data) => {
      setUnreadCount(data.filter((n) => !n.is_read).length);
    });
  }, [loggedIn, location.pathname]);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="sticky top-0 z-50 bg-gray-950 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-white">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
              <MapPin size={20} />
            </span>
            FindIt
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/browse" className="px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all flex items-center gap-1.5">
              <Search size={16} /> Browse
            </Link>
            {loggedIn && (
              <>
                <Link to="/report" className="px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all flex items-center gap-1.5">
                  <PlusCircle size={16} /> Report
                </Link>
                <Link to="/notifications" className="relative px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all flex items-center gap-1.5">
                  <Bell size={16} />
                  Notifications
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
                <Link to="/claims/received" className="px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all">
                  Claims Inbox
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {loggedIn ? (
              <>
                <Link to="/dashboard" className="p-2 rounded-full hover:bg-white/5 transition-all text-gray-400 hover:text-white">
                  <User size={20} />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full hover:bg-white/5 transition-all text-gray-400 hover:text-white"
                  title="Log out"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full text-sm font-semibold text-gray-950 bg-white hover:scale-105 transition-all"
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