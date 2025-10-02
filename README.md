# 🚀 Cognilearn: Your AI-Powered Study Buddy! 📚

Welcome to **Cognilearn**, the ultimate full-stack app that transforms your study sessions into epic adventures! Unleash the power of AI to conquer PDFs, chat with your documents, and keep your study game on point with sleek local tools. Whether you're a night owl cramming or a morning warrior planning, this app's got your back! 🌟

## ✨ What Makes It Awesome?

- **🔐 Secure Auth**: Register and login like a pro with JWT magic – your data's locked down tight!
- **📄 PDF Wizardry**: Upload PDFs, extract text, and store smart embeddings in MongoDB for lightning-fast searches.
- **🤖 AI Summaries**: Let OpenAI GPT-3.5 distill your docs into bite-sized brilliance.
- **💬 Chat with Docs**: Ask questions and get AI-powered answers straight from your uploaded materials.
- **🛠️ Local Superpowers**: Notes, tasks, goals, timer, timetable, and progress tracking – all stored locally for offline awesomeness.
- **🎨 Sleek UI**: A responsive React frontend with a jaw-dropping login page that screams "I'm ready to study!"

## 🛠️ Tech Arsenal

- **Backend**: Node.js + Express (the dynamic duo), MongoDB + Mongoose (data heroes), JWT (auth guardian), Multer (file uploader), pdf-parse (PDF tamer), LangChain + OpenAI API (AI wizards).
- **Frontend**: React (UI superstar), React Router (navigation ninja), Axios (API whisperer), CSS (style sorcerer).
- **Auth**: JWT tokens protecting your routes like a fortress.
- **AI**: OpenAI GPT-3.5 turbocharging summaries and chats.

## 🚀 Launch Sequence: Get It Running!

### Prerequisites (Gear Up!)
- Node.js & npm (your coding fuel)
- MongoDB Atlas account (cloud database fortress)
- OpenAI API key (AI superpower unlock)

### Backend Ignition
1. Blast off to the backend:

   ```bash
   cd study-assistant/backend
   ```

2. Forge your `.env` secrets file:

   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret
   OPENAI_API_KEY=your_openai_api_key
   ```

3. Load up the dependencies:

   ```bash
   npm install
   ```

4. Fire up the server:

   ```bash
   npm start
   ```

### Frontend Liftoff
1. Navigate to the frontend command center:

   ```bash
   cd study-assistant
   ```

2. Install the frontend arsenal:

   ```bash
   npm install
   ```

3. Launch the dev server:

   ```bash
   npm start
   ```

### 🎯 Mission Control: How to Use
- **Sign Up/Login**: Create your account or dive back in – the app awaits!
- **Upload PDFs**: Drop your study docs and watch the magic happen.
- **Summarize**: Get AI-generated overviews to save your brainpower.
- **Chat Away**: Query your docs like chatting with a genius friend.
- **Local Tools**: Jot notes, track tasks, set goals, time sessions, plan timetables, and monitor progress – all offline-ready!

## 📁 Project Blueprint
- `backend/`: The brain – Express server, routes, models, middleware, AI integrations.
- `src/`: The face – React components, styles, routing wizardry.
- `public/`: Static assets and the HTML launchpad.

## 📝 Pro Tips
- AI features need your MongoDB Atlas URI and OpenAI key to unleash their full potential.
- Local tools are localStorage-based – study offline like a boss!
- The login page? Styled to impress – big, bold, and beautiful!

## 📜 License
This project is open source under the MIT License – share the knowledge! 🌍

Ready to study smarter, not harder? Let's do this! 💪📖
