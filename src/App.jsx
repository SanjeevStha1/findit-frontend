import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import Browse from './pages/browse';
import ItemDetail from './pages/ItemDetail';
import ClaimForm from './pages/ClaimForm';
import ReceivedClaims from './pages/ReceivedClaims';
import MatchCandidates from './pages/MatchCandidates';
import Notifications from './pages/Notifications';
import MyClaims from './pages/MyClaims';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/items/:id" element={<ItemDetail />} />
          <Route path="/items/:id/claim" element={<ClaimForm />} />
          <Route path="/items/:id/matches" element={<MatchCandidates />} />
          <Route path="/claims/received" element={<ReceivedClaims />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/claims/mine" element={<MyClaims />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App; 