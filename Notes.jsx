import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { FileText, Plus, Search } from "lucide-react";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import { Alert, Button, Card, Input } from "../components/ui";

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadNotes() {
    setError("");
    try {
      const q = query(collection(db, "notes"), where("userId", "==", user.uid));
      const snapshot = await getDocs(q);
      const rows = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
      rows.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setNotes(rows);
    } catch (err) { setError("Unable to load notes. Verify your Firestore database and security rules."); }
  }

  useEffect(() => { loadNotes(); }, [user.uid]);

  async function saveNote(values) {
    setBusy(true); setError(""); setNotice("");
    try {
      if (editing) {
        await updateDoc(doc(db, "notes", editing.id), { title: values.title, content: values.content });
        setNotice("Your note has been updated.");
      } else {
        await addDoc(collection(db, "notes"), { ...values, userId: user.uid, createdAt: serverTimestamp() });
        setNotice("Your note has been saved.");
      }
      setEditing(null); setShowForm(false); await loadNotes();
    } catch { setError("Could not save the note. Please check your connection and security rules."); }
    finally { setBusy(false); }
  }

  async function deleteNote(id) {
    if (!window.confirm("Delete this note permanently?")) return;
    setError(""); setNotice("");
    try {
      await deleteDoc(doc(db, "notes", id));
      setNotes((current) => current.filter((note) => note.id !== id));
      setNotice("Note deleted.");
    } catch { setError("Could not delete this note. Please try again."); }
  }

  const filtered = notes.filter((note) => `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="content-page">
      <PageHeader eyebrow="YOUR KNOWLEDGE LIBRARY" title="My Notes" description="Capture, revisit and organize the things worth remembering." action={!showForm && !editing ? <Button onClick={() => setShowForm(true)}><Plus size={16} /> Add note</Button> : null} />
      {error && <Alert type="error">{error}</Alert>}
      {notice && <Alert type="success">{notice}</Alert>}
      {(showForm || editing) && <Card className="editor-card"><div className="editor-heading"><div><p className="eyebrow">{editing ? "REFINE YOUR THOUGHTS" : "NEW ENTRY"}</p><h2>{editing ? "Edit note" : "Create a note"}</h2></div></div><NoteForm initialNote={editing} onSave={saveNote} onCancel={() => { setEditing(null); setShowForm(false); }} saving={busy} /></Card>}
      <div className="notes-toolbar"><div><h2>All notes <span className="count-badge">{notes.length}</span></h2><p>Your personal collection</p></div><div className="search-box"><Search size={17} /><Input aria-label="Search notes" placeholder="Search your notes…" value={search} onChange={(e) => setSearch(e.target.value)} /></div></div>
      {filtered.length ? <div className="notes-grid">{filtered.map((note) => <NoteCard key={note.id} note={note} onEdit={(item) => { setEditing(item); setShowForm(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} onDelete={deleteNote} />)}</div> : (
        <Card className="empty-state"><span className="empty-icon"><FileText /></span><h3>{search ? "No matching notes" : "Nothing written yet"}</h3><p>{search ? "Try another search term." : "Create a note to save your first class summary, idea or reminder."}</p>{!search && <Button onClick={() => setShowForm(true)}><Plus size={16} /> Create a note</Button>}</Card>
      )}
    </div>
  );
}
