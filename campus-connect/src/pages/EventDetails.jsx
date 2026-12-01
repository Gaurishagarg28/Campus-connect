
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEvent, deleteEvent } from '../api';
import { useAuth } from '../AuthContext';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch event details
  useEffect(() => {
    let cancelled = false;
    getEvent(id)
      .then((data) => {
        if (!cancelled) {
          setEvent(data);
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Delete event
  const handleDelete = async () => {
    try {
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  // Show loading
  if (loading) return <p>Loading...</p>;

  // Show error
  if (error) return <p className="error">{error}</p>;

  return (
    <main className="container">

      <Link to="/">Back to events</Link>

      <article className="card details">

        <span className="badge">{event.category}</span>

        <h1>{event.title}</h1>

        <p>Organised by {event.club}</p>
        <p>Date: {event.date}</p>
        <p>Seats: {event.registered} of {event.seats} taken</p>

        {user?.role === 'admin' && (
          <button onClick={handleDelete}>
            Delete Event
          </button>
        )}

      </article>
    </main>
  );
}
