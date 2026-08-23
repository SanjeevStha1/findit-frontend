import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Bell, User, LogOut, Search, PlusCircle, Inbox, MessageSquareQuote, Menu, X } from 'lucide-react';
import { isLoggedIn, logout, getNotifications } from '../api';

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedIn = isLoggedIn();
  const [unreadCount, setUnreadCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loggedIn) return;
    let isMounted = true;
    getNotifications().then((data) => {
      if (isMounted && data && Array.isArray(data)) {
        setUnreadCount(data.filter((n) => !n.is_read).length);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [loggedIn, location.pathname]);

  // Close mobile menu handler
  const handleNavClick = () => setMobileMenuOpen(false);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const isCurrent = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-[#1C2723] flex flex-col font-sans selection:bg-[#00875A]/20 selection:text-[#00875A]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-[#F4F7F6]/90 backdrop-blur-md border-b border-[#E3ECE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#00875A] text-white shadow-sm shadow-[#00875A]/20 group-hover:scale-105 transition-transform">
              <MapPin size={20} className="stroke-[2.5]" />
            </span>
            <span className="font-extrabold text-2xl tracking-tight text-[#111827]">
              Find<span className="text-[#00875A]">It</span>
            </span>
          </Link>

          {/* Desktop Center Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white/70 border border-[#E3ECE8] p-1.5 rounded-full shadow-xs">
            <Link
              to="/browse"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                isCurrent('/browse')
                  ? 'bg-[#1C2723] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827] hover:bg-black/5'
              }`}
            >
              <Search size={15} />
              Browse
            </Link>

            {loggedIn && (
              <>
                <Link
                  to="/report"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isCurrent('/report')
                      ? 'bg-[#1C2723] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-black/5'
                  }`}
                >
                  <PlusCircle size={15} />
                  Report Item
                </Link>

                <Link
                  to="/claims/received"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isCurrent('/claims/received')
                      ? 'bg-[#1C2723] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-black/5'
                  }`}
                >
                  <Inbox size={15} />
                  Claims Inbox
                </Link>
                <Link
                  to="/claims/mine"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isCurrent('/claims/mine')
                      ? 'bg-[#1C2723] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-black/5'
                  }`}
                >
                  <MessageSquareQuote size={15} />
                  My Claims
                </Link>
                <Link
                  to="/notifications"
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isCurrent('/notifications')
                      ? 'bg-[#1C2723] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-black/5'
                  }`}
                >
                  <Bell size={15} />
                  Notifications
                  {unreadCount > 0 && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#C83722] text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              </>
            )}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {loggedIn ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    isCurrent('/dashboard')
                      ? 'bg-[#00875A] text-white border-[#00875A]'
                      : 'bg-white border-[#D5DFDA] text-[#1C2723] hover:border-[#1C2723]'
                  }`}
                >
                  <User size={16} />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2.5 rounded-full text-[#4B5563] hover:text-[#C83722] hover:bg-[#C83722]/10 transition-colors border border-transparent hover:border-[#C83722]/20"
                  title="Log out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/login"
                  className="px-5 py-2.5 rounded-full text-sm font-medium text-[#111827] border border-[#D5DFDA] bg-white hover:bg-gray-50 hover:border-[#111827] transition-all"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-full text-sm font-medium text-white bg-[#C83722] hover:bg-[#B32F1C] shadow-xs active:scale-[0.98] transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 md:hidden">
            {loggedIn && unreadCount > 0 && (
              <Link to="/notifications" className="relative p-2 text-[#111827]">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#C83722]" />
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-[#D5DFDA] bg-white text-[#111827] hover:bg-gray-50 transition-colors focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E3ECE8] px-4 pt-3 pb-6 space-y-2 shadow-lg">
            <Link
              to="/browse"
              onClick={handleNavClick}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[#111827] hover:bg-[#F4F7F6]"
            >
              <Search size={18} className="text-[#00875A]" />
              Browse Reports
            </Link>

            {loggedIn ? (
              <>
                <Link
                  to="/report"
                  onClick={handleNavClick}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[#111827] hover:bg-[#F4F7F6]"
                >
                  <PlusCircle size={18} className="text-[#00875A]" />
                  Report an Item
                </Link>
                <Link
                  to="/claims/received"
                  onClick={handleNavClick}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[#111827] hover:bg-[#F4F7F6]"
                >
                  <Inbox size={18} className="text-[#00875A]" />
                  Claims Inbox
                </Link>
                <Link
                  to="/notifications"
                  onClick={handleNavClick}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-[#111827] hover:bg-[#F4F7F6]"
                >
                  <span className="flex items-center gap-3">
                    <Bell size={18} className="text-[#00875A]" />
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#C83722] text-white text-xs font-bold">
                      {unreadCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/dashboard"
                  onClick={handleNavClick}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[#111827] hover:bg-[#F4F7F6]"
                >
                  <User size={18} className="text-[#00875A]" />
                  My Dashboard
                </Link>
                <div className="pt-2 border-t border-gray-100">
                  <button
                    onClick={() => {
                      handleNavClick();
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-[#C83722] hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>
                </div>
              </>
            ) : (
              <div className="pt-3 grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="w-full py-2.5 text-center rounded-full text-sm font-medium border border-[#D5DFDA] text-[#111827] bg-white hover:bg-gray-50"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={handleNavClick}
                  className="w-full py-2.5 text-center rounded-full text-sm font-medium text-white bg-[#C83722] hover:bg-[#B32F1C]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#E3ECE8] bg-white/50 py-6 text-center text-xs text-[#6B7280]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} FindIt. AI-driven recovery network for Kathmandu.</p>
          <div className="flex items-center gap-4 text-[#4B5563]">
            <Link to="/browse" className="hover:underline">Explore</Link>
            <Link to="/report" className="hover:underline">Report</Link>
            <Link to="/login" className="hover:underline">Account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
