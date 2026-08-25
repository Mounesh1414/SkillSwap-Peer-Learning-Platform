import { useEffect, useState } from 'react';

const apiBase = 'http://localhost:5000/api';

export default function SessionsPage() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetch(`${apiBase}/sessions`)
      .then((response) => response.json())
      .then((payload) => setSessions(payload.sessions || []))
      .catch(() => setSessions([]));
  }, []);

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Sessions</h1>
        <p>Keep track of upcoming and completed learning sessions.</p>
      </div>

      <div className="user-list">
        {sessions.map((session) => (
          <div key={session.id} className="user-item">
            <div className="user-meta">
              <h4>{session.title}</h4>
              <p>Partner: {session.partner}</p>
              <p>Date: {session.date}</p>
            </div>
            <div className="chip">{session.status}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
