import { useEffect, useState } from 'react';

const apiBase = 'http://localhost:5000/api';

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch(`${apiBase}/requests`)
      .then((response) => response.json())
      .then((payload) => setRequests(payload.requests || []))
      .catch(() => setRequests([]));
  }, []);

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Skill requests</h1>
        <p>Review incoming requests and manage your learning exchanges.</p>
      </div>

      <div className="user-list">
        {requests.map((request) => (
          <div key={request.id} className="user-item">
            <div className="user-meta">
              <h4>{request.sender} → {request.target}</h4>
              <p>Skill: {request.skill}</p>
            </div>
            <div className="chip">{request.status}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
