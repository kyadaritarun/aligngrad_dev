import useAdminAuth from './useAdminAuth.js';
import AdminShell from './AdminShell.jsx';
import LoginPage from '../features/auth/LoginPage.jsx';

export default function App() {
  const { token, login, logout } = useAdminAuth();
  if (!token) return <LoginPage onLogin={login} />;
  return <AdminShell onLogout={logout} />;
}
