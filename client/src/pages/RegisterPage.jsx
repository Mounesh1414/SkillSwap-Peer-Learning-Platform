import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', location: '' });

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    alert(`Account created for ${form.name}`);
  };

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Create your account</h1>
        <p>Start sharing skills and building meaningful learning connections.</p>
      </div>

      <form className="form-card" onSubmit={onSubmit}>
        <div className="form-grid">
          <label className="label">
            Full name
            <input name="name" value={form.name} onChange={onChange} placeholder="Your name" />
          </label>

          <label className="label">
            Location
            <input name="location" value={form.location} onChange={onChange} placeholder="Your city" />
          </label>

          <label className="label full">
            Email
            <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
          </label>

          <label className="label full">
            Password
            <input name="password" type="password" value={form.password} onChange={onChange} placeholder="Create a password" />
          </label>
        </div>

        <div className="auth-actions">
          <Link to="/login">Already have an account?</Link>
          <button className="btn btn-primary" type="submit">Register</button>
        </div>
      </form>
    </main>
  );
}
