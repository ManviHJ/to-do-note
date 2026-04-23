import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
  priority: String
});

export default mongoose.model("Note", noteSchema);