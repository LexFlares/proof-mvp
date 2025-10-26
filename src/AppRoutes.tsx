import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import { Dashboard } from './pages/Dashboard';
import { Verify } from './pages/Verify';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/verify" element={<Verify />} />
      </Routes>
    </BrowserRouter>
  );
}

