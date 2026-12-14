import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { Button, Card } from "./ui";

export default function NoteCard({ note, onEdit, onDelete }) {
  const date = note.createdAt?.toDate ? note.createdAt.toDate() : null;
  return (
    <Card className="note-card">
      <div className="note-card-top">
        <span className="note-dot" />
        <div className="note-actions">
          <Button variant="icon" aria-label="Edit note" onClick={() => onEdit(note)}><Pencil size={16} /></Button>
          <Button variant="icon-danger" aria-label="Delete note" onClick={() => onDelete(note.id)}><Trash2 size={16} /></Button>
        </div>
      </div>
      <h3>{note.title}</h3>
      <p className="note-content">{note.content}</p>
      <div className="note-date"><CalendarDays size={14} /> {date ? date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "Recently added"}</div>
    </Card>
  );
}
