import { useState, useEffect } from 'react';

const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';

const emptyForm = { cgpa: '8.2', internships: '2', projects: '4', coding_score: '75' };

const PRESETS = [
  { label: 'Top Performer', values: { cgpa: '9.4', internships: '3', projects: '6', coding_score: '92' } },
  { label: 'Balanced', values: { cgpa: '8.2', internships: '2', projects: '4', coding_score: '75' } },
  { label: 'Early Stage', values: { cgpa: '6.1', internships: '0', projects: '1', coding_score: '38' } },
];

// FastAPI sends validation errors as { detail: [ { loc: ['body', 'cgpa'], msg: '...' } ] }
function readError(data) {
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((d) => `${d.loc[d.loc.length - 1]}: ${d.msg}`)
      .join(' | ');
  }
  return data.detail || 'Something went wrong';
}

export default function Predict() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [displayPercent, setDisplayPercent] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const percent = result ? Math.round(result.placed_probability * 100) : 0;

  useEffect(() => {
    if (!result) return;
    let frameId;
    const duration = 550;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayPercent(Math.round(percent * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [result, percent]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function applyPreset(values) {
    setForm(values);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setDisplayPercent(0);
    if (Object.values(form).some((v) => v === '')) {
      setError('Please fill every field');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${ML_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cgpa: Number(form.cgpa),
          internships: Number(form.internships),
          projects: Number(form.projects),
          coding_score: Number(form.coding_score),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(readError(data));
      setResult(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Could not reach the ML service. Is it running on ' + ML_URL + '?'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className='container'>
      <div className='page-header'>
        <span className='kicker'>ML SANDBOX // SIMULATED DATA ONLY</span>
        <h1>PLACEMENT PREDICTOR</h1>
        <p className='muted'>
          Demo only. Trained on synthetic data — never use this to make real decisions about people.
        </p>
      </div>

      <div className='preset-row'>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type='button'
            className='preset-chip'
            onClick={() => applyPreset(p.values)}
          >
            Preset: {p.label}
          </button>
        ))}
      </div>

      <section className='predict-grid'>
        <form className='form' onSubmit={handleSubmit}>
          <label>
            <span className='label-row'>
              <span>CGPA (0 to 10)</span>
              <span className='label-val'>{form.cgpa || '0'}</span>
            </span>
            <input
              type='range'
              min='0'
              max='10'
              step='0.1'
              name='cgpa'
              value={form.cgpa || 0}
              onChange={handleChange}
            />
            <input
              type='number'
              step='0.1'
              name='cgpa'
              value={form.cgpa}
              onChange={handleChange}
            />
          </label>
          <label>
            <span className='label-row'>
              <span>Internships (0 to 10)</span>
              <span className='label-val'>{form.internships || '0'}</span>
            </span>
            <input
              type='range'
              min='0'
              max='10'
              step='1'
              name='internships'
              value={form.internships || 0}
              onChange={handleChange}
            />
            <input
              type='number'
              name='internships'
              value={form.internships}
              onChange={handleChange}
            />
          </label>
          <label>
            <span className='label-row'>
              <span>Projects (0 to 20)</span>
              <span className='label-val'>{form.projects || '0'}</span>
            </span>
            <input
              type='range'
              min='0'
              max='20'
              step='1'
              name='projects'
              value={form.projects || 0}
              onChange={handleChange}
            />
            <input
              type='number'
              name='projects'
              value={form.projects}
              onChange={handleChange}
            />
          </label>
          <label>
            <span className='label-row'>
              <span>Coding score (0 to 100)</span>
              <span className='label-val'>{form.coding_score || '0'}</span>
            </span>
            <input
              type='range'
              min='0'
              max='100'
              step='1'
              name='coding_score'
              value={form.coding_score || 0}
              onChange={handleChange}
            />
            <input
              type='number'
              name='coding_score'
              value={form.coding_score}
              onChange={handleChange}
            />
          </label>
          <button type='submit' disabled={loading}>
            {loading ? 'Running model...' : 'Run prediction'}
          </button>
          {error && <p role='alert' className='error'>{error}</p>}
        </form>

        {result ? (
          <article key={`${result.placed_probability}-${result.model_version}`} className='result'>
            <span className={result.label === 'likely' ? 'verdict-pill' : 'verdict-pill unlikely'}>
              VERDICT // {result.label}
            </span>
            <div className='score-readout'>{displayPercent}%</div>
            <div className='bar'>
              <div className='bar-fill' style={{ width: `${displayPercent}%` }} />
            </div>
            <div className='pill-strip'>
              <span className='mini-tag'>CGPA {form.cgpa}</span>
              <span className='mini-tag'>{form.internships} INTERNSHIPS</span>
              <span className='mini-tag'>{form.projects} PROJECTS</span>
              <span className='mini-tag'>CODE {form.coding_score}</span>
            </div>
            <p className='mono-meta'>ANSWERED BY MODEL // {result.model_version}</p>
          </article>
        ) : (
          <article className='result result-standby'>
            <span className='verdict-pill'>STANDBY</span>
            <h2>READY TO SCORE</h2>
            <p className='muted'>
              Pick a preset above or dial the sliders on the left, then hit Run prediction to see how the FastAPI model scores the profile.
            </p>
            <div className='pill-strip'>
              <span className='mini-tag'>POST /predict</span>
              <span className='mini-tag'>LIVE FASTAPI</span>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}
