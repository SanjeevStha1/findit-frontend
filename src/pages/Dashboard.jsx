import { isLoggedIn, logout } from '../api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  if (!isLoggedIn()) {
    navigate('/login');
    return null;
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>You're logged in.</p>
      <button onClick={handleLogout}>Log Out</button>
    </div>
  );
}

export default Dashboard;