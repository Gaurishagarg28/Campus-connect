import { Link } from 'react-router-dom';

export default function EventCard({ event, isRegistered, onToggle, index = 0 }) {
  const taken = event.registered + (isRegistered ? 1 : 0);
  const seatsLeft = Math.max(0, event.seats - taken);
  const fillPercent = Math.min(100, Math.round((taken / Math.max(1, event.seats)) * 100));

  return (
    <article className='card' style={{ '--i': index }}>
      <div className='card-top'>
        <span className='badge' data-cat={event.category}>{event.category}</span>
        <span className='mono-meta'>{event.date}</span>
      </div>

      <h3><Link to={`/events/${event.id}`}>{event.title}</Link></h3>
      <p className='muted'>Hosted by {event.club}</p>

      <div className='seat-meter'>
        <div className='seat-row'>
          <span>{seatsLeft > 0 ? `${seatsLeft} spots left` : 'Sold out'}</span>
          <span>{taken}/{event.seats}</span>
        </div>
        <div className='meter-track'>
          <div className='meter-fill' style={{ width: `${fillPercent}%` }} />
        </div>
      </div>

      <button
        className={isRegistered ? 'btn-registered' : ''}
        onClick={() => onToggle(event.id)}
        disabled={seatsLeft === 0 && !isRegistered}
      >
        {isRegistered ? 'Drop RSVP' : seatsLeft === 0 ? 'Full' : 'Lock my spot'}
      </button>
    </article>
  );
}
