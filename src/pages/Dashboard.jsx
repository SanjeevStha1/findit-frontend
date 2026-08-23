import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlusCircle, Search, Bell, FileText, ArrowRight, Inbox, Sparkles, Eye } from 'lucide-react';
import { isLoggedIn, getMyItems, getNotifications } from '../api';

function StatusBadge({ type }) {
  const isLost = type === 'lost';
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
        isLost
          ? 'bg-[#FBE4DD] text-[#C83722] border-[#C83722]/20'
          : 'bg-[#D1ECE6] text-[#00875A] border-[#00875A]/20'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isLost ? 'bg-[#C83722]' : 'bg-[#00875A]'}`} />
      {type}
    </span>
  );
}

function Dashboard() {
  const [items, setItems] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    let isMounted = true;
    Promise.all([getMyItems(), getNotifications()]).then(([itemsData, notifData]) => {
      if (isMounted) {
        setItems(itemsData || []);
        setNotifications(notifData || []);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-[#52605B]">Loading your dashboard...</p>
      </div>
    );
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="space-y-10">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">Overview Dashboard</h1>
          <p className="text-sm text-[#52605B] mt-1">Manage your active lost and found reports and match alerts.</p>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#C83722] hover:bg-[#B32F1C] shadow-xs active:scale-[0.98] transition-all"
        >
          <PlusCircle size={16} />
          New Report
        </Link>
      </div>

      {/* Stat cards inspired by zig.ai */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard
          icon={<FileText size={20} />}
          label="My Active Reports"
          value={items.length}
          iconBg="bg-[#D7E8F6] text-[#1E6091]"
        />
        <StatCard
          icon={<Bell size={20} />}
          label="Unread Alerts"
          value={unreadCount}
          iconBg="bg-[#FBE4DD] text-[#C83722]"
        />
        <StatCard
          icon={<Inbox size={20} />}
          label="Total Activity Logs"
          value={notifications.length}
          iconBg="bg-[#D1ECE6] text-[#00875A]"
        />
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Link
          to="/report"
          className="group bg-white rounded-2xl border border-[#E3ECE8] p-6 shadow-xs hover:shadow-md hover:border-[#C83722]/30 transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FBE4DD] text-[#C83722] flex items-center justify-center group-hover:scale-105 transition-transform">
              <PlusCircle size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] text-base group-hover:text-[#C83722] transition-colors">
                Report an Item
              </h3>
              <p className="text-xs text-[#6B7280]">Submit a lost or found report with map pin</p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#F4F7F6] group-hover:bg-[#C83722] group-hover:text-white flex items-center justify-center text-[#6B7280] transition-colors">
            <ArrowRight size={16} />
          </div>
        </Link>

        <Link
          to="/browse"
          className="group bg-white rounded-2xl border border-[#E3ECE8] p-6 shadow-xs hover:shadow-md hover:border-[#00875A]/30 transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#D1ECE6] text-[#00875A] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Search size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] text-base group-hover:text-[#00875A] transition-colors">
                Browse Community
              </h3>
              <p className="text-xs text-[#6B7280]">Search city-wide map &amp; item directory</p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#F4F7F6] group-hover:bg-[#00875A] group-hover:text-white flex items-center justify-center text-[#6B7280] transition-colors">
            <ArrowRight size={16} />
          </div>
        </Link>
      </div>

      {/* Notifications preview section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell size={18} className="text-[#00875A]" />
            <h2 className="text-lg font-bold text-[#111827]">Recent Activity &amp; Matches</h2>
          </div>
          <Link to="/notifications" className="text-xs font-semibold text-[#00875A] hover:underline flex items-center gap-1">
            View all alerts <ArrowRight size={13} />
          </Link>
        </div>

        {notifications.length === 0 ? (
          <EmptyState icon={<Bell size={26} />} text="No notifications yet. You will be notified when matches appear." />
        ) : (
          <div className="bg-white rounded-2xl border border-[#E3ECE8] divide-y divide-[#E3ECE8] overflow-hidden shadow-xs">
            {notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={`px-5 py-4 flex items-center justify-between gap-4 transition-colors ${
                  !n.is_read ? 'bg-[#D1ECE6]/10' : 'hover:bg-gray-50/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      !n.is_read ? 'bg-[#C83722] animate-pulse' : 'bg-transparent'
                    }`}
                  />
                  <p className={`text-sm truncate ${!n.is_read ? 'font-bold text-[#111827]' : 'text-[#52605B]'}`}>
                    {n.message}
                  </p>
                </div>
                <span className="text-[11px] text-[#9CA3AF] whitespace-nowrap flex-shrink-0">
                  {new Date(n.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My Reports */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-[#00875A]" />
            <h2 className="text-lg font-bold text-[#111827]">My Reported Items ({items.length})</h2>
          </div>
          <Link to="/report" className="text-xs font-semibold text-[#00875A] hover:underline">
            + Add report
          </Link>
        </div>

        {items.length === 0 ? (
          <EmptyState icon={<FileText size={26} />} text="You haven't reported any lost or found items yet." />
        ) : (
          <div className="grid gap-3.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#E3ECE8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="flex-shrink-0">
                    <StatusBadge type={item.report_type} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-[#111827] text-base">{item.category_name}</p>
                    <p className="text-xs text-[#6B7280] line-clamp-1 mt-0.5">{item.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100 flex-shrink-0">
                  <Link
                    to={`/items/${item.id}`}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#D5DFDA] text-[#1C2723] hover:bg-gray-50 transition-all"
                  >
                    <Eye size={13} />
                    View Details
                  </Link>
                  <Link
                    to={`/items/${item.id}/matches`}
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-[#00875A] hover:bg-[#00744D] shadow-2xs transition-all"
                  >
                    <Sparkles size={13} />
                    AI Matches
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

function StatCard({ icon, label, value, iconBg }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E3ECE8] p-6 shadow-xs flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div>
        <p className="text-3xl font-extrabold text-[#111827] tracking-tight">{value}</p>
        <p className="text-xs font-medium text-[#6B7280] mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E3ECE8] py-14 px-4 flex flex-col items-center justify-center text-center text-[#9CA3AF] shadow-xs">
      <div className="w-12 h-12 rounded-full bg-[#F4F7F6] flex items-center justify-center mb-3 text-[#6B7280]">
        {icon}
      </div>
      <p className="text-sm font-medium text-[#52605B] max-w-sm">{text}</p>
    </div>
  );
}

export default Dashboard;
