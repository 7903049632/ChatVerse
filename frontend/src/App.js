import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [chats, setChats] = useState([]);
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null); // Track which chat is being edited

  const baseURL = "http://localhost:8080/api/chats";

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    const res = await axios.get(baseURL);
    setChats(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sender || !message) return;

    const newChat = { sender, message };

    if (editId) {
      // 📝 Update existing chat
      await axios.put(`${baseURL}/${editId}`, newChat);
      setEditId(null);
    } else {
      // 💬 Create new chat
      await axios.post(baseURL, newChat);
    }

    setSender("");
    setMessage("");
    fetchChats();
  };

  const handleEdit = (chat) => {
    // ✏️ Load chat into form for editing
    setSender(chat.sender);
    setMessage(chat.message);
    setEditId(chat.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${baseURL}/${id}`);
    fetchChats();
  };

  return (
    <div className="chatverse-container">
      <h1>🚀 ChatVerse</h1>

      <form onSubmit={handleSubmit} className="chat-form">
        <input
          type="text"
          placeholder="👤 Sender"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
        />
        <input
          type="text"
          placeholder="💬 Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">{editId ? "✅ Update" : "📨 Send"}</button>
      </form>

      <div className="chat-list">
        {chats.map((chat) => (
          <div key={chat.id} className="chat-card">
            <div className="chat-header">
              <strong>🧑‍🚀 {chat.sender}</strong>
            </div>
            <p className="chat-message">{chat.message}</p>
            <div className="chat-buttons">
              <button
                className="edit-btn"
                onClick={() => handleEdit(chat)}
              >
                ✏️ Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(chat.id)}
              >
                ❌ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
