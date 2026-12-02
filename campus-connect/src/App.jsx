import { lazy, Suspense } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './pages/Home';
import Predict from './pages/Predict';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './AuthContext';

// These pages are downloaded only when the user visits them
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

export default function App() {
  const { user, logout } = useAuth();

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
      </div>

      <Suspense fallback={<main className='container'><p className='muted'>Loading view...</p></main>}>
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
      </Suspense>
    </>
  );
}
