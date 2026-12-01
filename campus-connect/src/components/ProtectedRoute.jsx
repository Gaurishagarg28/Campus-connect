
import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  // Check if authentication is still loading
  if (loading) {
    return <p>Loading...</p>;
  }

  // If user is not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check user's role
  if (role && user.role !== role) {
    return <p className="error">
      You do not have permission to view this page.
    </p>;
  }

  // If all checks pass, show the page
  return children;
}
