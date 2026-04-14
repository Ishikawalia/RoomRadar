import React, { useContext, useState } from 'react';
import { Navigate, Route, Routes, NavLink } from 'react-router-dom';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import BrowsePage from './pages/BrowsePage';
import MatchesPage from './pages/MatchesPage';
import ShortlistPage from './pages/ShortlistPage';
import ChatPage from './pages/ChatPage';
import CreateRoomPage from './pages/CreateRoomPage';
import BookingsPage from './pages/BookingsPage';
import MyRoomsPage from './pages/MyRoomsPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useContext(AuthContext);
  if (loading) return (
    <div className="page">
      <div className="spinner-wrap"><div className="spinner" /></div>
    </div>
  );
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function OwnerRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return (
    <div className="page">
      <div className="spinner-wrap"><div className="spinner" /></div>
    </div>
  );
  if (!user || user.role !== 'owner') {
    return (
      <div className="page">
        <div className="empty-state">
          <span className="empty-state-icon">🔒</span>
          <h3>Owner Only</h3>
          <p>You must be a house owner to access this page.</p>
        </div>
      </div>
    );
  }
  return children;
}

function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function Layout() {
  const { user, logout } = useContext(AuthContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) closeMobile();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLink = (to, label) => (
    <NavLink
      className={({ isActive }) => `nav-item${isActive ? ' active-link' : ''}`}
      to={to}
      onClick={closeMobile}
    >
      {label}
    </NavLink>
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="logo" onClick={closeMobile}>
            ◉ RoomRadar
          </NavLink>

          <nav className="desktop-nav">
            {!user ? (
              <div className="nav-group">
                {navLink('/login', 'Login')}
                <NavLink to="/register" className="nav-item nav-register" onClick={closeMobile}>
                  Register
                </NavLink>
              </div>
            ) : (
              <div className="nav-group">
                {navLink('/browse', 'Browse')}
                {navLink('/matches', 'Matches')}
                {navLink('/shortlist', 'Shortlist')}
                {navLink('/bookings', 'Bookings')}
                {user.role === 'owner' && navLink('/my-rooms', 'My Rooms')}
                {navLink('/profile', 'Profile')}
                <button className="nav-item nav-logout" onClick={() => { logout(); closeMobile(); }}>
                  Sign out
                </button>
                
                <div className="user-badge-nav">
                  <div className="user-avatar-sm">{getInitials(user.name)}</div>
                </div>
              </div>
            )}
          </nav>

          <button
            className={`mobile-toggle ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className="burger" />
          </button>
        </div>

        {/* Mobile Slide-Down Menu */}
        <div className={`mobile-nav-tray ${mobileOpen ? 'open' : ''}`}>
          {user && (
            <div className="mobile-user-header">
              <div className="user-avatar-lg">{getInitials(user.name)}</div>
              <div className="mobile-user-details">
                <div className="user-name">{user.name}</div>
                <div className="user-role">{user.role}</div>
              </div>
            </div>
          )}
          <div className="mobile-links-grid">
            {!user ? (
              <>
                {navLink('/login', '🔑 Login')}
                {navLink('/register', '📝 Register')}
              </>
            ) : (
              <>
                {navLink('/browse', '🏠 Browse Rooms')}
                {navLink('/matches', '💡 My Matches')}
                {navLink('/shortlist', '❤️ Shortlist')}
                {navLink('/bookings', '📅 My Bookings')}
                {user.role === 'owner' && navLink('/my-rooms', '🏘 My Rooms')}
                {user.role === 'owner' && navLink('/create-room', '➕ List Room')}
                {navLink('/profile', '👤 My Profile')}
                <button className="mobile-logout-btn" onClick={() => { logout(); closeMobile(); }}>
                  Sign Out
                </button>
              </>
            )}
          </div>
        </div>
        
        {mobileOpen && <div className="nav-backdrop" onClick={closeMobile} />}
      </header>

      <main className="main" onClick={closeMobile}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/browse" element={<ProtectedRoute><BrowsePage /></ProtectedRoute>} />
          <Route path="/matches" element={<ProtectedRoute><MatchesPage /></ProtectedRoute>} />
          <Route path="/shortlist" element={<ProtectedRoute><ShortlistPage /></ProtectedRoute>} />
          <Route path="/chat/:mode/:id" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
          <Route path="/chat/:roomId" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
          <Route path="/create-room" element={<ProtectedRoute><OwnerRoute><CreateRoomPage /></OwnerRoute></ProtectedRoute>} />
          <Route path="/edit-room/:id" element={<ProtectedRoute><OwnerRoute><CreateRoomPage /></OwnerRoute></ProtectedRoute>} />
          <Route path="/my-rooms" element={<ProtectedRoute><OwnerRoute><MyRoomsPage /></OwnerRoute></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />
          <Route path="*" element={
            <div className="page">
              <div className="empty-state">
                <span className="empty-state-icon">🔍</span>
                <h3>Page not found</h3>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}
