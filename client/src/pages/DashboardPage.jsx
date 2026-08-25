import { useEffect, useState } from 'react';

const apiBase = 'http://localhost:5000/api';

export default function DashboardPage() {
  const [data, setData] = useState({ stats: {}, recommendations: [], notifications: [] });

  useEffect(() => {
    fetch(`${apiBase}/dashboard`)
      .then((response) => response.json())
      .then((payload) => setData(payload))
      .catch(() => setData({ stats: {}, recommendations: [], notifications: [] }));
  }, []);

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Welcome back, Mounesh 👋</h1>
        <p>Your learning dashboard is ready.</p>
      </div>

      <div className="summary-row">
        {Object.entries(data.stats).map(([key, value]) => (
          <div key={key} className="metric">
            <strong>{value}</strong>
            <span>{key}</span>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="list-card">
          <h3>Recommended peers</h3>
          <div className="user-list">
            {data.recommendations?.map((person) => (
              <div key={person.id} className="user-item">
                <div className="user-meta">
                  <h4>{person.name}</h4>
                  <p>{person.profession}</p>
                  <p>Teaches: {person.teaches.join(', ')}</p>
                  <p>Wants: {person.wants.join(', ')}</p>
                </div>
                <div>
                  <div className="chip">{person.match}% Match</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="list-card">
          <h3>Notifications</h3>
          <div className="user-list">
            {data.notifications?.map((note, index) => (
              <div key={`${note}-${index}`} className="notice">{note}</div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}
