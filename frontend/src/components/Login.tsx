import { useState, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { loginUser } from '../api/notesApi';
import { AuthContext } from '../contexts/AuthContext';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const history = useHistory();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await loginUser({ username, password });
      //save the token in our react state
      login(data.token, data.username, data.name, data.email);
      history.push('/'); // redirect back home
    } catch (err) {
      setError('Invalid username or password'); // hw3 requested behavior
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Login</h2>
      <form data-testid="login_form" onSubmit={handleLogin}>
        <div><input type="text" placeholder="Username" data-testid="login_form_username" value={username} onChange={(e) => setUsername(e.target.value)} /></div>
        <div><input type="password" placeholder="Password" data-testid="login_form_password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <button type="submit" data-testid="login_form_login">Login</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
export default Login;