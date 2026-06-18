# AI Learning Platform - Deployment Guide

## Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Server
```bash
npm start
```

### 3. Open in Browser
```
http://localhost:3000
```

## Features Implemented

✅ 6 AI/ML Modules with chapters
✅ Video playback integration
✅ PowerPoint summaries
✅ MCQ Quizzes with instant feedback
✅ Voice-based practice sessions
✅ Voice-based doubt clearing
✅ Performance certificates
✅ Fully responsive design

## Modules Covered

1. Understanding Chatbots
2. Tokenization
3. Embedding
4. Neural Networks
5. AI Attention Mechanism
6. RAG System

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js + Express
- **Speech**: Web Speech API (native browser support)
- **Database Ready**: MongoDB (optional)

## Browser Requirements

- Chrome/Edge 25+
- Firefox 20+
- Safari 14.1+
(For speech recognition features)

## Deploy to Production

### Heroku
```bash
heroku create your-app-name
git push heroku main
```

### Docker
```bash
docker build -t ai-learning .
docker run -p 3000:3000 ai-learning
```

## Features Details

### Video Learning
- Integrated YouTube player
- Chapter-wise organization

### Assessment System
- Multiple choice questions
- Instant feedback (correct/incorrect)
- Score tracking

### Interactive Sessions
- **Practice**: AI chatbot asks practice questions
- **Doubt**: Free-form doubt clearing with voice
- Both support speech-to-text and text-to-speech

### Certificates
- Auto-generated based on performance
- Downloadable PDF format
- Includes student name, module, score, date

## Notes

- Replace YouTube video URLs with actual educational videos
- Add MongoDB connection for persistent storage
- Integrate with actual speech AI (Google Cloud Speech, Azure)
- Add user authentication for progress tracking
