import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Chat = () => {
  const [docs, setDocs] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/documents', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDocs(response.data);
      } catch (err) {
        setError('Failed to load documents');
      }
    };
    fetchDocs();
  }, []);

  const handleChat = async (e) => {
    e.preventDefault();
    if (!selectedDoc || !question) return;

    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/documents/chat', {
        docId: selectedDoc,
        question,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAnswer(response.data.answer);
    } catch (err) {
      setError(err.response?.data?.message || 'Chat failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat">
      <h2>Chat with Your Documents</h2>
      <form onSubmit={handleChat}>
        <select value={selectedDoc} onChange={(e) => setSelectedDoc(e.target.value)} required>
          <option value="">Select a document</option>
          {docs.map(doc => (
            <option key={doc._id} value={doc._id}>{doc.fileName}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Ask a question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Thinking...' : 'Ask'}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
      {answer && <div className="answer"><h3>Answer:</h3><p>{answer}</p></div>}
    </div>
  );
};

export default Chat;
