import { useEffect, useState } from "react";
import { Button, Input } from "./ui";
import { Save, X } from "lucide-react";

export default function NoteForm({ initialNote, onSave, onCancel, saving }) {
  const [title, setTitle] = useState(initialNote?.title || "");
  const [content, setContent] = useState(initialNote?.content || "");

  useEffect(() => {
    setTitle(initialNote?.title || "");
    setContent(initialNote?.content || "");
  }, [initialNote]);

  async function submit(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;
    await onSave({ title: title.trim(), content: content.trim() });
    if (!initialNote) { setTitle(""); setContent(""); }
  }

  return (
    <form className="note-form" onSubmit={submit}>
      <label className="field-label" htmlFor="note-title">Note title</label>
      <Input id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Data Structures — Week 4" maxLength={90} required />
      <label className="field-label" htmlFor="note-content">Your note</label>
      <textarea id="note-content" className="textarea" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write down an idea, class summary or reminder…" rows={6} maxLength={10000} required />
      <div className="form-footer">
        <span className="character-count">{content.length}/10000</span>
        <div className="button-row">
          {onCancel && <Button type="button" variant="secondary" onClick={onCancel}><X size={16} /> Cancel</Button>}
          <Button type="submit" disabled={saving || !title.trim() || !content.trim()}><Save size={16} /> {saving ? "Saving…" : initialNote ? "Save changes" : "Save note"}</Button>
        </div>
      </div>
    </form>
  );
}
