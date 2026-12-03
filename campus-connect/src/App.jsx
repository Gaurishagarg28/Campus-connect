import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Predict from './pages/Predict';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './AuthContext';

// These pages are downloaded only when the user visits them
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

const MARQUEE_ITEMS = [
  'CAMPUS//CONNECT',
  'LIVE EVENT DROPS',
  'ML PLACEMENT SANDBOX',
  'ZERO FOMO',
  'INSTANT RSVP',
  'SEASON 26',
];

export default function App() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('campus_theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('campus_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <div className='nav-wrap'>
        <nav className='nav'>
          <Link to='/' className='brand'>CAMPUS//CONNECT</Link>
          <NavLink to='/' end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Events
          </NavLink>
          <NavLink to='/predict' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Predictor
          </NavLink>
          {user && user.role === 'admin' && (
            <NavLink to='/create' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Create Event
            </NavLink>
          )}
          <span className='spacer' />
          <button type='button' className='theme-toggle' onClick={toggleTheme}>
            {theme === 'light' ? 'VOID MODE' : 'PAPER MODE'}
          </button>
          {user ? (
            <>
              <span className='user-pill'>@{user.name} / {user.role}</span>
              <button className='link-button' onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to='/login' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Login
              </NavLink>
              <Link to='/register' className='nav-cta'>Sign up</Link>
            </>
          )}
        </nav>

        <div className='marquee-bar' aria-hidden='true'>
          <div className='marquee-track'>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className='marquee-item'>{item} //</span>
            ))}
          </div>
        </div>
      </div>

      <Suspense fallback={<main className='container'><div className='empty-state'>Loading view...</div></main>}>
        <div key={location.pathname} className='page-transition'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/events/:id' element={<EventDetails />} />
            <Route
              path='/create'
              element={
                <ProtectedRoute role='admin'>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/predict' element={<Predict />} />
            <Route path='*' element={<main className='container'><div className='empty-state'>404 — Page not found</div></main>} />
          </Routes>
        </div>
      </Suspense>
    </>
  );
}
