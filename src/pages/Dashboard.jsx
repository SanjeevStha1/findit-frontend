import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlusCircle, Search, Bell, FileText, ArrowRight, Inbox } from 'lucide-react';
import { isLoggedIn, getMyItems, getNotifications } from '../api';

function StatusBadge({ type }) {
  const styles =
    type === 'lost'
      ? 'bg-orange-50 text-orange-600 border-orange-100'
      : 'bg-emerald-50 text-emerald-600 border-emerald-100';
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${styles}`}>
      {type.toUpperCase()}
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
    Promise.all([getMyItems(), getNotifications()]).then(([itemsData, notifData]) => {
      setItems(itemsData);
      setNotifications(notifData);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <p className="text-gray-500 text-center py-16">Loading dashboard...</p>;
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage your reports and stay on top of matches.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<FileText size={20} />} label="Active Reports" value={items.length} color="indigo" />
        <StatCard icon={<Bell size={20} />} label="Unread Notifications" value={unreadCount} color="purple" />
        <StatCard icon={<Inbox size={20} />} label="Total Notifications" value={notifications.length} color="gray" />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/report"
          className="group flex items-center justify-between p-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-200 transition-all hover:scale-[1.02]"
        >
          <div className="flex items-center gap-3">
            <PlusCircle size={22} />
            <span className="font-semibold">Report Lost or Found Item</span>
          </div>
          <ArrowRight size={18} className="opacity-70 group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          to="/browse"
          className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 transition-all hover:scale-[1.02]"
        >
          <div className="flex items-center gap-3 text-gray-800">
            <Search size={22} />
            <span className="font-semibold">Browse All Reports</span>
          </div>
          <ArrowRight size={18} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Notifications preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Recent Notifications</h2>
          <Link to="/notifications" className="text-sm text-indigo-600 font-medium hover:underline">
            View all
          </Link>
        </div>
        {notifications.length === 0 ? (
          <EmptyState icon={<Bell size={28} />} text="No notifications yet." />
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
            {notifications.slice(0, 5).map((n) => (
              <div key={n.id} className="px-5 py-3.5 flex items-center gap-3">
                {!n.is_read && <span className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0" />}
                <p className={`text-sm ${n.is_read ? 'text-gray-500' : 'text-gray-900 font-medium'}`}>
                  {n.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My reports */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">My Reports</h2>
        {items.length === 0 ? (
          <EmptyState icon={<FileText size={28} />} text="You haven't reported anything yet." />
        ) : (
          <div className="grid gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3">
                  <StatusBadge type={item.report_type} />
                  <div>
                    <p className="font-medium text-gray-900">{item.category_name}</p>
                    <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Link to={`/items/${item.id}`} className="text-gray-500 hover:text-gray-900">
                    View
                  </Link>
                  <Link to={`/items/${item.id}/matches`} className="text-indigo-600 font-medium hover:underline">
                    Matches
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

function StatCard({ icon, label, value, color }) {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    purple: 'bg-purple-50 text-purple-600',
    gray: 'bg-gray-100 text-gray-600',
  };
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 py-12 flex flex-col items-center text-gray-400">
      {icon}
      <p className="mt-3 text-sm">{text}</p>
    </div>
  );
}

export default Dashboard;