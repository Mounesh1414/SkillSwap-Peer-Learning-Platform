import { useEffect, useState } from 'react';

const apiBase = 'http://localhost:5000/api';

export default function DiscoverPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`${apiBase}/users`)
      .then((response) => response.json())
      .then((payload) => setUsers(payload.users || []))
      .catch(() => setUsers([]));
  }, []);

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Discover peers</h1>
        <p>Find people who can help you learn and collaborate.</p>
      </div>

      <div className="user-list">
        {users.map((user) => (
          <div key={user.id} className="user-item">
            <div className="user-meta">
              <h4>{user.name}</h4>
              <p>{user.bio}</p>
              <p>Teaches: {user.skillsTeach.join(', ')}</p>
              <p>Wants to learn: {user.skillsLearn.join(', ')}</p>
            </div>
            <div className="chip">{user.rating}★</div>
          </div>
        ))}
      </div>
    </main>
  );
}
