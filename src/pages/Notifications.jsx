import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNotifications, markNotificationRead } from '../api';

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

  if (loading) return <p>Loading notifications...</p>;

  return (
    <div>
      <h1>Notifications</h1>
      {notifications.length === 0 && <p>No notifications yet.</p>}
      <ul>
        {notifications.map((n) => (
          <li
            key={n.id}
            style={{
              fontWeight: n.is_read ? 'normal' : 'bold',
              marginBottom: '10px',
            }}
          >
            {n.related_item_id ? (
              <Link to={`/items/${n.related_item_id}`}>{n.message}</Link>
            ) : (
              n.message
            )}
            {' '}
            <small>({new Date(n.created_at).toLocaleString()})</small>
            {!n.is_read && (
              <button onClick={() => handleMarkRead(n.id)} style={{ marginLeft: '10px' }}>
                Mark as read
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notifications;