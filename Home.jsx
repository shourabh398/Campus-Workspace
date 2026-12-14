import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Cloud, LockKeyhole, Sparkles, CheckCircle2 } from "lucide-react";
import { Button, Card } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <div className="pill"><Sparkles size={14} /> YOUR PERSONAL CAMPUS SPACE</div>
          <h1>Make room for<br /><span>better thinking.</span></h1>
          <p className="hero-text">A calm, secure space for university students to collect class notes, organize ideas and keep learning in focus.</p>
          <div className="hero-actions">
            <Link to={user ? "/dashboard" : "/register"}><Button>{user ? "Open workspace" : "Get started"} <ArrowRight size={17} /></Button></Link>
            {!user && <Link to="/login" className="text-link">Already have an account? Sign in</Link>}
          </div>
          <div className="hero-trust"><CheckCircle2 size={16} /> Institutional email access <span>·</span> Private by design</div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow" />
          <Card className="preview-card">
            <div className="preview-top"><span className="preview-logo"><BookOpen size={17} /></span><span>My workspace</span><span className="online-dot" /></div>
            <div className="preview-greeting">Good morning 👋</div>
            <div className="preview-title">Your ideas, all in one place.</div>
            <div className="preview-stats"><div><strong>12</strong><small>Notes saved</small></div><div><strong>04</strong><small>Recent topics</small></div></div>
            <div className="preview-note"><span className="note-bar" /><div><b>Data Structures</b><small>Binary trees & traversal</small></div><span className="preview-date">Today</span></div>
            <div className="preview-note"><span className="note-bar purple" /><div><b>Software Engineering</b><small>React component patterns</small></div><span className="preview-date">Yesterday</span></div>
          </Card>
          <div className="floating-badge"><LockKeyhole size={17} /><span><b>Private space</b><small>Your notes stay yours</small></span></div>
        </div>
      </section>
      <section className="features-section">
        <div className="section-heading"><p className="eyebrow">A simpler way to stay organized</p><h2>Everything you need.<br /><span>Nothing you don't.</span></h2></div>
        <div className="feature-grid">
          <Card className="feature-card"><span className="feature-icon"><BookOpen /></span><h3>Notes that make sense</h3><p>Capture class summaries, ideas and reminders in one easy-to-manage place.</p></Card>
          <Card className="feature-card"><span className="feature-icon blue"><LockKeyhole /></span><h3>Private by default</h3><p>Verified institutional accounts and user-specific access keep your workspace private.</p></Card>
          <Card className="feature-card"><span className="feature-icon violet"><Cloud /></span><h3>Available online</h3><p>Your notes are stored in the cloud and remain available when you return.</p></Card>
        </div>
      </section>
    </div>
  );
}
