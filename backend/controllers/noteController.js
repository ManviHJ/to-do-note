import Note from "../models/Note.js";

export const addNote = async (req, res) => {
  const note = new Note(req.body);
  await note.save();
  res.json(note);
};

export const getNotes = async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
};

export const deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};