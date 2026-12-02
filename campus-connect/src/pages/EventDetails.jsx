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

  if (loading) {
    return <main className='container'><div className='empty-state'>Loading event...</div></main>;
  }

  if (error) {
    return <main className='container'><p className='error'>{error}</p></main>;
  }

  return (
    <main className='container'>
      <Link to='/' className='back-pill'>BACK TO EVENTS</Link>

      <article className='card details'>
        <div className='card-top'>
          <span className='badge' data-cat={event.category}>{event.category}</span>
          <span className='mono-meta'>EVENT #{event.id}</span>
        </div>

        <h1>{event.title}</h1>
        <p className='muted'>Organised by {event.club}</p>

        <div className='detail-grid'>
          <div className='detail-item'>
            <span className='detail-label'>Date</span>
            <strong>{event.date}</strong>
          </div>
          <div className='detail-item'>
            <span className='detail-label'>Registered</span>
            <strong>{event.registered}</strong>
          </div>
          <div className='detail-item'>
            <span className='detail-label'>Capacity</span>
            <strong>{event.seats}</strong>
          </div>
        </div>

        {user?.role === 'admin' && (
          <button onClick={handleDelete}>
            Delete Event
          </button>
        )}
      </article>
    </main>
  );
}
