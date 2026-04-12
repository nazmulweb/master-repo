import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import SaaSAdmin from './pages/SaaSAdmin';
import MenuManager from './pages/MenuManager';
import PosTerminal from './pages/PosTerminal';
import KDS from './pages/KDS';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Core Global Application Manager Route */}
        <Route path="/saas" element={<SaaSAdmin />} />
        
        {/* Dynamic nested routing isolating SaaS instances directly natively! */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="pos" replace />} />
          <Route path="menu" element={<MenuManager />} />
          <Route path="pos" element={<PosTerminal />} />
          <Route path="kds" element={<KDS />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
