import { useState, useEffect } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  
  // Uses your live Render URL in production, or localhost during development
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetch(`${API_URL}/messages`)
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text) return;
    const res = await fetch(`${API_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const newMessage = await res.json();
    setMessages([newMessage, ...messages]);
    setText('');
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>PERN Guestbook</h1>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message..." />
        <button type="submit">Post</button>
      </form>
      <ul>
        {messages.map((m) => <li key={m.id}>{m.text}</li>)}
      </ul>
    </div>
  );
}

export default App;
