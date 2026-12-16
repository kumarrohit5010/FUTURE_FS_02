
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const LeadDetails = () => {
  const { id } = useParams();

  const [lead, setLead] = useState(null);
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [leadRes, noteRes] = await Promise.all([
        API.get(`/leads/${id}`),
        API.get(`/notes/${id}`),
      ]);

      setLead(leadRes.data.lead);
      setNotes(noteRes.data.notes);
    } catch {
      setError("Unable to load lead details.");
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const addNote = async (e) => {
    e.preventDefault();

    if (!content.trim()) return;

    try {
      await API.post(`/notes/${id}`, { content });
      setContent("");
      loadData();
    } catch {
      setError("Unable to save note.");
    }
  };

  if (!lead) {
    return (
      <div>
        <Navbar title="Lead Details" />
        {error || "Loading lead..."}
        <p><Link to="/leads">Back to leads</Link></p>
      </div>
    );
  }

  return (
    <div>
      <Navbar title="Lead Details" />

      <div className="content-card">
        <h3>{lead.name}</h3>
        <p>{lead.email}</p>

        <div className="details-grid">
          <p><strong>Phone:</strong> {lead.phone || "—"}</p>
          <p><strong>Company:</strong> {lead.company || "—"}</p>
          <p><strong>Service:</strong> {lead.service || "—"}</p>
          <p><strong>Source:</strong> {lead.source}</p>
          <p><strong>Status:</strong> {lead.status}</p>
          <p>
            <strong>Created:</strong>{" "}
            {new Date(lead.createdAt).toLocaleString()}
          </p>
        </div>

        <h4>Inquiry Message</h4>
        <p>{lead.message || "No message provided."}</p>
      </div>

      <div className="content-card notes-card">
        <h3>Follow-up Notes</h3>
        <p>Record conversations and client updates.</p>

        <form onSubmit={addNote}>
          <textarea
            placeholder="Write a follow-up note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
          />

          <button className="primary-btn">Add Note</button>
        </form>

        <div className="notes-list">
          {notes.map((note) => (
            <div className="note-item" key={note._id}>
              <p>{note.content}</p>
              <small>
                {note.createdBy?.name || "Admin"} ·{" "}
                {new Date(note.createdAt).toLocaleString()}
              </small>
            </div>
          ))}

          {notes.length === 0 && <p>No notes added yet.</p>}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default LeadDetails;
