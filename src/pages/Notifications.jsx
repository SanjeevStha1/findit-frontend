import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Sparkles, ShieldCheck, Info, Check } from 'lucide-react';
import { getNotifications, markNotificationRead, markAllNotificationsRead } from '../api';

const typeIcons = {
  match: (
    <div className="w-9 h-9 rounded-xl bg-[#D7E8F6] text-[#1E6091] flex items-center justify-center flex-shrink-0">
      <Sparkles size={16} />
    </div>
  ),
  claim_update: (
    <div className="w-9 h-9 rounded-xl bg-[#D1ECE6] text-[#00875A] flex items-center justify-center flex-shrink-0">
      <ShieldCheck size={16} />
    </div>
  ),
  system: (
    <div className="w-9 h-9 rounded-xl bg-[#F4F7F6] text-[#52605B] flex items-center justify-center flex-shrink-0">
      <Info size={16} />
    </div>
  ),
};

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    getNotifications().then((data) => {
      setNotifications(data || []);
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

  async function handleMarkAllRead() {
    await markAllNotificationsRead();
    load();
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-[#52605B]">Loading notifications...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D5DFDA] shadow-2xs text-xs font-semibold text-[#00875A] mb-3">
          <Bell size={14} />
          <span>Real-time match &amp; verification stream</span>
        </div>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">
              Notifications &amp; Activity ({notifications.length})
            </h1>
            <p className="text-sm text-[#52605B] mt-1">
              Stay updated on proximity match alerts, ownership claims, and item approvals.
            </p>
          </div>
          {notifications.some((n) => !n.is_read) && (
            <button
              onClick={handleMarkAllRead}
              className="text-xs font-semibold text-[#00875A] hover:underline whitespace-nowrap"
            >
              Mark all as read
            </button>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E3ECE8] py-16 px-4 flex flex-col items-center text-center text-[#9CA3AF] shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F4F7F6] flex items-center justify-center mb-3 text-[#6B7280]">
            <Bell size={26} />
          </div>
          <p className="text-base font-bold text-[#111827]">No activity yet</p>
          <p className="text-xs text-[#52605B] mt-1">
            When new match candidates or claims are registered, alerts will appear here.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#E3ECE8] divide-y divide-[#E3ECE8] overflow-hidden shadow-xs">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex items-center justify-between gap-4 p-5 transition-colors ${
                !n.is_read ? 'bg-[#D1ECE6]/10' : 'hover:bg-gray-50/50'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                {typeIcons[n.type] || typeIcons.system}
                
                <div className="min-w-0">
                  {n.related_item_id ? (
                    <Link
                      to={`/items/${n.related_item_id}`}
                      className={`text-sm block hover:text-[#00875A] transition-colors ${
                        !n.is_read ? 'font-bold text-[#111827]' : 'text-[#4B5563]'
                      }`}
                    >
                      {n.message}
                    </Link>
                  ) : (
                    <p className={`text-sm ${!n.is_read ? 'font-bold text-[#111827]' : 'text-[#4B5563]'}`}>
                      {n.message}
                    </p>
                  )}
                  
                  <p className="text-[11px] text-[#9CA3AF] mt-0.5 font-medium">
                    {new Date(n.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                {!n.is_read && (
                  <button
                    onClick={() => handleMarkRead(n.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#00875A] bg-[#D1ECE6] hover:bg-[#BFE5DD] px-3 py-1.5 rounded-full transition-colors"
                  >
                    <Check size={13} />
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;
