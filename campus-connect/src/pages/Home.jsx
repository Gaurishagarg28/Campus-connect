import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../api';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';

const categories = ['All', 'Tech', 'Cultural', 'Sports'];

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slowLoad, setSlowLoad] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [registeredIds, setRegisteredIds] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const slowTimer = setTimeout(() => setSlowLoad(true), 2000);
    getEvents()
      .then((data) => setEvents(data))
      .catch((err) => setError(err.message))
      .finally(() => {
        clearTimeout(slowTimer);
        setLoading(false);
      });
    return () => clearTimeout(slowTimer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const counts = {
    All: events.length,
    Tech: events.filter((e) => e.category === 'Tech').length,
    Cultural: events.filter((e) => e.category === 'Cultural').length,
    Sports: events.filter((e) => e.category === 'Sports').length,
  };

  const filtered = events
    .filter(
      (e) =>
        e.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === 'All' || e.category === category)
    )
    .sort((a, b) => {
      if (sortBy === 'spots') {
        return (b.seats - b.registered) - (a.seats - a.registered);
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return String(a.date).localeCompare(String(b.date));
    });

  function toggleRegister(id) {
    const target = events.find((e) => e.id === id);
    const already = registeredIds.includes(id);
    setRegisteredIds((prev) =>
      already ? prev.filter((x) => x !== id) : [...prev, id]
    );
    if (target) {
      setToast(already ? `RSVP DROPPED // ${target.title}` : `SPOT LOCKED // ${target.title}`);
    }
  }

  function resetFilters() {
    setSearch('');
    setCategory('All');
    setSortBy('date');
  }

  if (loading) {
    return (
      <main className='container'>
        <section className='hero'>
          <span className='kicker'>LIVE CAMPUS FEED // SEASON 26</span>
          <h1>WHAT IS HAPPENING ON CAMPUS.</h1>
          <p className='hero-sub'>
            Zero FOMO. Track club drops, check live seat counts, and lock your spot in one click.
          </p>
        </section>

        {slowLoad && (
          <div className='loading-note'>
            WAKING UP RENDER API // FIRST REQUEST CAN TAKE ~30 SECONDS...
          </div>
        )}

        <section className='grid'>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='skeleton-card'>
              <div className='skeleton-line short' />
              <div className='skeleton-line title' />
              <div className='skeleton-line' />
              <div className='skeleton-line btn' />
            </div>
          ))}
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className='container'>
        <p role='alert' className='error'>Could not load events: {error}</p>
      </main>
    );
  }

  return (
    <main className='container'>
      <section className='hero'>
        <div className='hero-top'>
          <span className='kicker'>LIVE CAMPUS FEED // SEASON 26</span>
          <span className='mono-meta'>{events.length} ACTIVE LISTINGS</span>
        </div>
        <h1>WHAT IS HAPPENING ON CAMPUS.</h1>
        <p className='hero-sub'>
          Zero FOMO. Track club drops, check live seat counts, and lock your spot in one click.
        </p>
        <div className='hero-actions'>
          <a href='#feed' className='hero-btn'>Explore drops</a>
          <Link to='/predict' className='hero-btn hero-btn-alt'>Open ML Predictor</Link>
        </div>
      </section>

      <section className='stats'>
        <StatCard label='Total drops' value={events.length} />
        <StatCard label='On your radar' value={filtered.length} />
        <StatCard label='Spots locked' value={registeredIds.length} />
      </section>

      <section id='feed' className='controls'>
        <input
          type='text'
          placeholder='Search events by title...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label='Search events'
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label='Sort events'>
          <option value='date'>Sort: Soonest</option>
          <option value='spots'>Sort: Most spots</option>
          <option value='title'>Sort: A to Z</option>
        </select>
        <div className='chips'>
          {categories.map((c) => (
            <button
              key={c}
              className={c === category ? 'chip active' : 'chip'}
              onClick={() => setCategory(c)}
            >
              {c} ({counts[c]})
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className='empty-state'>
          <span>Nothing matches that filter right now.</span>
          <button type='button' className='preset-chip' onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <section className='grid'>
          {filtered.map((e, idx) => (
            <EventCard
              key={e.id}
              event={e}
              index={idx}
              isRegistered={registeredIds.includes(e.id)}
              onToggle={toggleRegister}
            />
          ))}
        </section>
      )}

      {toast && <div className='toast' role='status'>{toast}</div>}
    </main>
  );
}
