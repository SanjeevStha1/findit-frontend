import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, logout, getMyItems, getNotifications } from '../api';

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

  function handleLogout() {
    logout();
    navigate('/login');
  }

  if (loading) return <p>Loading dashboard...</p>;

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={handleLogout}>Log Out</button>

      <div>
        <Link to="/report"><button>+ Report Lost Item</button></Link>{' '}
        <Link to="/report"><button>+ Report Found Item</button></Link>{' '}
        <Link to="/browse"><button>Browse All Reports</button></Link>
      </div>

      <h2>Notifications {unreadCount > 0 && `(${unreadCount} unread)`}</h2>
      <ul>
        {notifications.slice(0, 5).map((n) => (
          <li key={n.id} style={{ fontWeight: n.is_read ? 'normal' : 'bold' }}>
            {n.message}
          </li>
        ))}
        {notifications.length === 0 && <p>No notifications yet.</p>}
      </ul>
      <Link to="/notifications">View all notifications &rarr;</Link>

      <h2>My Reports</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Link to={`/items/${item.id}`}>
              <strong>{item.report_type.toUpperCase()}</strong> — {item.category_name}: {item.description}
            </Link>
            {' '}
            <Link to={`/items/${item.id}/matches`}>(view matches)</Link>
          </li>
        ))}
        {items.length === 0 && <p>You haven't reported anything yet.</p>}
      </ul>
    </div>
  );
}

export default Dashboard;