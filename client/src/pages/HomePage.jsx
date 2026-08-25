import { ArrowRight, BookOpen, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '12', label: 'Skills' },
  { value: '8', label: 'Matches' },
  { value: '24', label: 'Sessions' },
];

const features = [
  {
    title: 'Teach what you know',
    text: 'Share your expertise and help others grow while building your reputation.',
    icon: BookOpen,
  },
  {
    title: 'Learn from the community',
    text: 'Find peers who can help you master skills faster through guided exchange.',
    icon: Users,
  },
  {
    title: 'Smart matching',
    text: 'Discover relevant people based on complementary skills and learning goals.',
    icon: Sparkles,
  },
];

export default function HomePage() {
  return (
    <main className="container hero">
      <div className="hero-grid">
        <section className="hero-card">
          <span className="kicker">Peer-to-peer learning</span>
          <h1>Swap skills, grow faster, and build meaningful connections.</h1>
          <p>
            SkillSwap helps people teach and learn through real-world peer exchange. Match with people who complement your skills and start collaborative learning sessions.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">Get started <ArrowRight size={16} /></Link>
            <Link to="/discover" className="btn btn-secondary">Explore peers</Link>
          </div>
          <div className="stats-row">
            {stats.map((item) => (
              <div key={item.label} className="metric">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <aside className="hero-card float-card">
          <h3>Top match</h3>
          <div className="match-badge">97% Match</div>
          <div style={{ marginTop: '18px' }}>
            <p><strong>Priya</strong></p>
            <p>Python Developer</p>
            <p>Teaches: Python, AWS</p>
            <p>Wants: React, Node.js</p>
          </div>
          <div className="link-row">
            <Link to="/profile" className="btn btn-secondary">View profile</Link>
            <button className="btn btn-primary">Request swap</button>
          </div>
        </aside>
      </div>

      <div className="card-grid">
        {features.map(({ title, text, icon: Icon }) => (
          <article key={title} className="panel">
            <Icon size={24} color="#4f46e5" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
