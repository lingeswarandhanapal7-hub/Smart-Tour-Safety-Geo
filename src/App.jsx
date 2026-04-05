import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { NeonNavbar } from './components/ui/Navbar';
import { NeuralGridDrift } from './components/ui/Backgrounds';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import IncidentResponse from './pages/IncidentResponse';
import Admin from './pages/Admin';
import { useStore } from './store/useStore';

function PrivateRoute({ children }) {
  const isAuthenticated = useStore((s) => s.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Global animated background */}
      <NeuralGridDrift />
      {/* Global navbar */}
      <NeonNavbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/incidents" element={<PrivateRoute><IncidentResponse /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute><Admin /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
