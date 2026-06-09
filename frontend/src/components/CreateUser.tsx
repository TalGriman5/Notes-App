import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { registerUser } from '../api/notesApi';

function CreateUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const history = useHistory();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerUser({ name, email, username, password });
      // on success, redirect to homepage (still logged out)
      history.push('/');
    } catch (err) {
      console.error('Failed to create user', err);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Create New User</h2>
      <form data-testid="create_user_form" onSubmit={handleRegister}>
        <div><input type="text" placeholder="Name" data-testid="create_user_form_name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><input type="email" placeholder="Email" data-testid="create_user_form_email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><input type="text" placeholder="Username" data-testid="create_user_form_username" value={username} onChange={(e) => setUsername(e.target.value)} /></div>
        <div><input type="password" placeholder="Password" data-testid="create_user_form_password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <button type="submit" data-testid="create_user_form_create_user">Create User</button>
      </form>
    </div>
  );
}
export default CreateUser;