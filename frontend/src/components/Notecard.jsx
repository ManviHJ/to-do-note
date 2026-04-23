import "../css/NoteCard.css";

function NoteCard({ note, onDelete }) {
  return (
    <div className={`card priority-${note.priority.toLowerCase()}`}>
      <h4>{note.title}</h4>
      <p>{note.description}</p>
      <p>Priority: {note.priority}</p>

      <button onClick={() => onDelete(note._id)}>Delete</button>
    </div>
  );
}

export default NoteCard;