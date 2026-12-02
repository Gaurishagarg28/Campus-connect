import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <main className='container'>
      <div className='page-header'>
        <span className='kicker'>MEMBER ACCESS</span>
        <h1>LOG IN</h1>
      </div>

      <div className='form-shell'>
        <form className='form' onSubmit={handleSubmit}>
          <label>Email
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>Password
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <p className='error'>{error}</p>}

          <button type='submit' disabled={saving}>
            {saving ? 'Signing in...' : 'Log in'}
          </button>

          <p className='muted'>
            New here? <Link to='/register'>Create an account</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
