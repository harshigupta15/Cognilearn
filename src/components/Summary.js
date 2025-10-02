import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Summary = () => {
  const [docs, setDocs] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState('');
  const [summary, setSummary] = useState('');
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

  const handleSummarize = async (e) => {
    e.preventDefault();
    if (!selectedDoc) return;

    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/documents/summarize', {
        docId: selectedDoc,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSummary(response.data.summary);
    } catch (err) {
      setError(err.response?.data?.message || 'Summarization failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="summary">
      <h2>Document Summary</h2>
      <form onSubmit={handleSummarize}>
        <select value={selectedDoc} onChange={(e) => setSelectedDoc(e.target.value)} required>
          <option value="">Select a document</option>
          {docs.map(doc => (
            <option key={doc._id} value={doc._id}>{doc.fileName}</option>
          ))}
        </select>
        <button type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Summarize'}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
      {summary && (
        <div className="summary-content">
          <h3>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
};

export default Summary;
