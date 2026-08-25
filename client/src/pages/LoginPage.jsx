import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    alert(`Logged in as ${form.email}`);
  };

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Welcome back</h1>
        <p>Log in to continue learning and teaching.</p>
      </div>

      <form className="form-card" onSubmit={onSubmit}>
        <div className="form-grid">
          <label className="label full">
            Email
            <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
          </label>

          <label className="label full">
            Password
            <input name="password" type="password" value={form.password} onChange={onChange} placeholder="••••••••" />
          </label>
        </div>

        <div className="auth-actions">
          <Link to="/register">Create account</Link>
          <button className="btn btn-primary" type="submit">Login</button>
        </div>
      </form>
    </main>
  );
}
