import { useState, useEffect } from "react";
import axios from "axios";
import NoteCard from "../components/Notecard.jsx";
import "../css/Home.css";

function Home() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");


  const getNotes = async () => {
    const res = await axios.get("http://localhost:5000/api/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    getNotes();
  }, []);

  const addNote = async () => {
    if (!title) return; 

    await axios.post("http://localhost:5000/api/notes/add", {
      title,
      description,
      priority
    });

    setTitle("");
    setDescription("");
    setPriority("Low");

    getNotes();
  };

 
  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/delete/${id}`);
    getNotes();
  };


  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Take a TO-DO-NOTE</h2>

  
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <select value={priority} onChange={e => setPriority(e.target.value)} 
        style={{backgroundColor: priority === "High" ? "red" : "green",
        color: "white"
       }}>
        <option value="Low">Low</option>
        <option value="High">High</option>
      </select>

      <button onClick={addNote}>Add Note</button>

      <input
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>No notes found</p>
      ) : (
        filtered.map(n => (
          <NoteCard key={n._id} note={n} onDelete={deleteNote} />
        ))
      )}
    </div>
  );
}

export default Home;