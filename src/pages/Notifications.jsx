import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Sparkles, ShieldCheck, Info } from 'lucide-react';
import { getNotifications, markNotificationRead } from '../api';

const typeIcons = {
  match: <Sparkles size={16} className="text-indigo-600" />,
  claim_update: <ShieldCheck size={16} className="text-emerald-600" />,
  system: <Info size={16} className="text-gray-400" />,
};

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    getNotifications().then((data) => {
      setNotifications(data);
      setLoading(false);
    });
  }

  useEffect(() => {
    load();
  }, []);

  async function handleMarkRead(id) {
    await markNotificationRead(id);
    load();
  }

  if (loading) return <p className="text-gray-400 text-center py-16">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Notifications</h1>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 py-16 flex flex-col items-center text-gray-400">
          <Bell size={28} />
          <p className="mt-3 text-sm">No notifications yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex items-start gap-3 px-5 py-4 ${!n.is_read ? 'bg-indigo-50/40 border-l-4 border-indigo-500' : ''}`}
            >
              <div className="mt-0.5">{typeIcons[n.type] || typeIcons.system}</div>
              <div className="flex-1 min-w-0">
                {n.related_item_id ? (
                  <Link
                    to={`/items/${n.related_item_id}`}
                    className={`text-sm hover:underline ${!n.is_read ? 'font-semibold text-gray-900' : 'text-gray-600'}`}
                  >
                    {n.message}
                  </Link>
                ) : (
                  <p className={`text-sm ${!n.is_read ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                    {n.message}
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(n.created_at).toLocaleString()}
                </p>
              </div>
              {!n.is_read && (
                <button
                  onClick={() => handleMarkRead(n.id)}
                  className="text-xs font-medium text-indigo-600 hover:underline flex-shrink-0"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;