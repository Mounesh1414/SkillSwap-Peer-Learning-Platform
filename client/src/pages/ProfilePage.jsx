export default function ProfilePage() {
  return (
    <main className="page container">
      <div className="page-header">
        <h1>Profile</h1>
        <p>Manage your bio, skills, availability, and reputation.</p>
      </div>

      <div className="form-card">
        <div className="form-grid">
          <label className="label full">
            Bio
            <textarea rows="4" defaultValue="Full-stack developer passionate about teaching React, Node.js, and MongoDB." />
          </label>

          <label className="label">
            Location
            <input defaultValue="Bengaluru, India" />
          </label>

          <label className="label">
            Availability
            <input defaultValue="Weekends" />
          </label>

          <label className="label full">
            Skills I teach
            <input defaultValue="React, Node.js, MongoDB" />
          </label>

          <label className="label full">
            Skills I want to learn
            <input defaultValue="AWS, Python" />
          </label>
        </div>

        <div className="auth-actions">
          <span className="chip">4.9 ★ rating</span>
          <button className="btn btn-primary" type="button">Save profile</button>
        </div>
      </div>
    </main>
  );
}
