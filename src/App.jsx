import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import Browse from './pages/Browse';
import ItemDetail from './pages/ItemDetail';
import ClaimForm from './pages/ClaimForm';
import ReceivedClaims from './pages/ReceivedClaims';
import MatchCandidates from './pages/MatchCandidates';
import Notifications from './pages/Notifications';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/login">Login</Link> |{' '}
        <Link to="/register">Register</Link> |{' '}
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/report">Report Item</Link> |{' '}
        <Link to="/browse">Browse</Link> |{' '}
        <Link to="/claims/received">My Claims Inbox</Link> |{' '}
        <Link to="/notifications">Notifications</Link> |{' '}
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/items/:id/claim" element={<ClaimForm />} />
        <Route path="/claims/received" element={<ReceivedClaims />} />
        <Route path="/items/:id/matches" element={<MatchCandidates />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

