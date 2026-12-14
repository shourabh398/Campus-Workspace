import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { ArrowUpRight, BookOpen, Plus, ShieldCheck } from "lucide-react";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
import { Button, Card, Alert } from "../components/ui";

export default function Dashboard() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const q = query(collection(db, "notes"), where("userId", "==", user.uid));
        const snap = await getDocs(q);
        if (!active) return;
        const notes = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        notes.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        setCount(notes.length); setRecent(notes.slice(0, 3));
      } catch { if (active) setError("Could not load your notes. Check your connection and Firestore rules."); }
    }
    load();
    return () => { active = false; };
  }, [user.uid]);

  const firstName = user.email?.split("@")[0]?.split(/[._-]/)[0] || "Student";
  return (
    <div className="content-page">
      <PageHeader eyebrow="YOUR PERSONAL SPACE" title={`Welcome back, ${firstName}.`} description="Here's a quick look at your workspace." action={<Link to="/notes"><Button><Plus size={16} /> New note</Button></Link>} />
      {error && <Alert type="error">{error}</Alert>}
      <div className="dashboard-grid">
        <Card className="stat-card"><span className="stat-icon"><BookOpen /></span><p className="stat-label">Total notes</p><strong className="stat-number">{count}</strong><span className="stat-caption">Your saved thoughts and class notes</span></Card>
        <Card className="stat-card security-stat"><span className="stat-icon"><ShieldCheck /></span><p className="stat-label">Account status</p><strong className="stat-status">Verified</strong><span className="stat-caption">Institutional email confirmed</span></Card>
      </div>
      <div className="section-row"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Recent notes</h2></div><Link to="/notes" className="text-link">View all notes <ArrowUpRight size={16} /></Link></div>
      {recent.length ? <div className="recent-list">{recent.map((note) => <Card key={note.id} className="recent-item"><span className="recent-icon"><BookOpen size={18} /></span><div><b>{note.title}</b><p>{note.content.slice(0, 100)}{note.content.length > 100 ? "…" : ""}</p></div></Card>)}</div> : (
        <Card className="empty-state"><span className="empty-icon"><BookOpen /></span><h3>Your notes will appear here</h3><p>Start by creating your first note. Keep a class summary, idea or reminder close at hand.</p><Link to="/notes"><Button>Create your first note <ArrowUpRight size={16} /></Button></Link></Card>
      )}
    </div>
  );
}
