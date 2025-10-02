# Study Assistant Setup and Implementation TODO

## Backend Setup
- [ ] Create backend/.env with MONGO_URI, JWT_SECRET, OPENAI_API_KEY placeholders
- [ ] Verify/install backend dependencies (express, mongoose, cors, dotenv, bcryptjs, jsonwebtoken, multer, pdf-parse, langchain, @langchain/openai)
- [ ] Improve chat endpoint in routes/documents.js to use MongoDBAtlasVectorSearch for better retrieval
- [ ] Run backend: cd study-assistant/backend && npm start

## Frontend Setup
- [ ] Verify/install frontend dependencies (react, react-router-dom, axios)
- [ ] Run frontend: cd study-assistant && npm start

## External Setup (User Action)
- [ ] Set up MongoDB Atlas: Create cluster, get connection URI, update MONGO_URI in .env
- [ ] Get OpenAI API key: Create account, generate key, update OPENAI_API_KEY in .env
- [ ] Generate JWT_SECRET: Use random string, update in .env

## Testing
- [ ] Register/login user
- [ ] Upload PDF document
- [ ] Generate summary
- [ ] Ask questions in chat
- [ ] Verify localStorage-based tools (notes, tasks) work independently

## Notes
- Existing study tools (notes, tasks, etc.) remain localStorage-based
- AI features (upload, summarize, chat) use backend with auth
- Chat uses vector similarity for Q&A on uploaded docs
