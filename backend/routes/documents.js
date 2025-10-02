const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const { RecursiveCharacterTextSplitter } = require('langchain/text_splitter');
const { OpenAIEmbeddings } = require('@langchain/openai');
const { ChatOpenAI } = require('@langchain/openai');
const { MongoDBAtlasVectorSearch } = require('langchain/vectorstores/mongodb_atlas');
const Document = require('../models/Document');
const auth = require('../middleware/auth');

const router = express.Router();

// Multer setup for file uploads
const upload = multer({ dest: 'uploads/' });

// Get user's documents
router.get('/', auth, async (req, res) => {
  try {
    const docs = await Document.find({ userId: req.user.id }).select('fileName _id');
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Upload document
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    const { file } = req;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    // Extract text from PDF
    const dataBuffer = fs.readFileSync(file.path);
    const data = await pdfParse(dataBuffer);
    const text = data.text;

    // Split text into chunks
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    const chunks = await splitter.splitText(text);

    // Generate embeddings
    const embeddings = new OpenAIEmbeddings({
      openAIApiKey: process.env.OPENAI_API_KEY,
    });
    const vectors = await embeddings.embedDocuments(chunks);

    // Store in DB
    const doc = new Document({
      userId: req.user.id,
      fileName: file.originalname,
      text,
      chunks: chunks.map((chunk, i) => ({ text: chunk, embedding: vectors[i] })),
    });
    await doc.save();

    fs.unlinkSync(file.path); // Clean up
    res.json({ message: 'Document uploaded successfully', docId: doc._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Upload failed' });
  }
});

// Summarize document
router.post('/summarize', auth, async (req, res) => {
  try {
    const { docId } = req.body;
    const doc = await Document.findOne({ _id: docId, userId: req.user.id });
    if (!doc) return res.status(404).json({ message: 'Document not found' });

    const llm = new ChatOpenAI({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'gpt-3.5-turbo',
    });
    const response = await llm.call(`Summarize the following text:\n\n${doc.text}`);
    res.json({ summary: response.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Summarization failed' });
  }
});

// Chat with document
router.post('/chat', auth, async (req, res) => {
  try {
    const { docId, question } = req.body;
    const doc = await Document.findOne({ _id: docId, userId: req.user.id });
    if (!doc) return res.status(404).json({ message: 'Document not found' });

    // Simple retrieval: find chunks with highest similarity (basic cosine)
    const questionEmbedding = await new OpenAIEmbeddings({ openAIApiKey: process.env.OPENAI_API_KEY }).embedQuery(question);
    let bestChunk = null;
    let maxSim = -1;
    for (const chunk of doc.chunks) {
      const sim = cosineSimilarity(questionEmbedding, chunk.embedding);
      if (sim > maxSim) {
        maxSim = sim;
        bestChunk = chunk;
      }
    }

    const llm = new ChatOpenAI({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: 'gpt-3.5-turbo',
    });
    const response = await llm.call(`Answer the question based on the following context:\n\n${bestChunk.text}\n\nQuestion: ${question}`);
    res.json({ answer: response.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Chat failed' });
  }
});

// Helper: Cosine similarity
function cosineSimilarity(vecA, vecB) {
  const dot = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const normA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const normB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return dot / (normA * normB);
}

module.exports = router;
