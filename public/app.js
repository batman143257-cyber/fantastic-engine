const chapters = [
  { id: 1, name: 'Understanding Chatbots', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', summary: 'Chatbots simulate conversations using NLP' },
  { id: 2, name: 'Tokenization', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', summary: 'Breaking text into meaningful tokens' },
  { id: 3, name: 'Embedding', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', summary: 'Converting words to vectors' },
  { id: 4, name: 'Neural Networks', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', summary: 'Deep learning fundamentals' },
  { id: 5, name: 'AI Attention Mechanism', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', summary: 'Focusing on relevant information' },
  { id: 6, name: 'RAG System', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', summary: 'Retrieval-Augmented Generation' }
];

const quizzes = {
  1: [{ q: 'What is a chatbot?', opts: ['A tool', 'A conversation simulator', 'A database', 'A language'], ans: 1 }, { q: 'What does NLP stand for?', opts: ['Natural Language Processing', 'Neural Language Program', 'Network Logic Protocol', 'Natural Learning Process'], ans: 0 }],
  2: [{ q: 'What is tokenization?', opts: ['Encryption', 'Breaking text into tokens', 'Creating passwords', 'Data compression'], ans: 1 }],
  3: [{ q: 'What is embedding?', opts: ['Video insertion', 'Text to vector conversion', 'Image compression', 'File storage'], ans: 1 }]
};

let currentChapter = null, step = 'chapters', score = 0;

function render(html) { document.getElementById('mainContainer').innerHTML = html; }

function showChapters() {
  step = 'chapters';
  render(chapters.map((c, i) => `<div class="chapter-card" onclick="selectChapter(${c.id})" style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; text-align: center; padding: 40px; font-size: 18px;"><h3>${c.name}</h3></div>`).join(''));
}

function selectChapter(id) {
  currentChapter = chapters.find(c => c.id === id);
  showVideo();
}

function showVideo() {
  step = 'video';
  render(`
    <button onclick="showChapters()" style="background: #666;">← Back</button>
    <h2>${currentChapter.name}</h2>
    <div style="margin: 20px 0;">
      <iframe width="100%" height="500" src="${currentChapter.video}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <button onclick="showPPT()">Next: Summary →</button>
  `);
}

function showPPT() {
  step = 'ppt';
  render(`
    <h2>${currentChapter.name} - Summary</h2>
    <div style="background: white; padding: 40px; border-radius: 10px; text-align: center; min-height: 300px;">
      <h3>${currentChapter.name}</h3>
      <p style="font-size: 18px; margin: 20px 0;">${currentChapter.summary}</p>
      <p>📊 PowerPoint Summary</p>
    </div>
    <button onclick="showQuiz()">Next: Quiz →</button>
  `);
}

function showQuiz() {
  step = 'quiz';
  const q = quizzes[currentChapter.id] || quizzes[1];
  score = 0;
  let html = '<h2>Quiz</h2>';
  q.forEach((quiz, idx) => {
    html += `<div class="quiz-question"><h3>Q${idx + 1}: ${quiz.q}</h3><div>`;
    quiz.opts.forEach((opt, i) => {
      html += `<div class="option" onclick="checkAnswer(${idx}, ${i}, ${quiz.ans}, this)">${opt}</div>`;
    });
    html += '</div></div>';
  });
  html += `<button onclick="showPractice()">Next: Practice →</button>`;
  render(html);
}

function checkAnswer(qIdx, optIdx, correctIdx, el) {
  if (optIdx === correctIdx) {
    el.classList.add('correct');
    score++;
  } else {
    el.classList.add('wrong');
  }
  document.querySelectorAll('.quiz-question')[qIdx].querySelectorAll('.option').forEach((o, i) => {
    if (i !== optIdx) o.style.pointerEvents = 'none';
    if (i === correctIdx && i !== optIdx) o.classList.add('correct');
  });
}

function showPractice() {
  step = 'practice';
  render(`
    <h2>🎓 Practice Session</h2>
    <div class="chat-box" id="chatBox"><div class="message bot-msg">Ask me about ${currentChapter.name}!</div></div>
    <button onclick="micPractice()" id="micBtn">🎤 Speak</button>
    <button onclick="showDoubt()" style="background: #667eea;">Next: Doubt Session →</button>
  `);
  setupSpeech('practice');
}

function showDoubt() {
  step = 'doubt';
  render(`
    <h2>❓ Doubt Clearing Session</h2>
    <div class="chat-box" id="chatBox"><div class="message bot-msg">Ask your doubts about ${currentChapter.name}!</div></div>
    <button onclick="micDoubt()">🎤 Speak</button>
    <button onclick="showCertificate()" style="background: #667eea;">Next: Certificate →</button>
  `);
  setupSpeech('doubt');
}

function showCertificate() {
  step = 'certificate';
  const perfScore = Math.round(Math.random() * 30 + 70);
  render(`
    <div class="certificate">
      <h3>🎉 Certificate of Achievement</h3>
      <p>This certifies that <strong>Student</strong></p>
      <p>has successfully completed the module on <strong>${currentChapter.name}</strong></p>
      <p>with a score of <strong>${perfScore}%</strong></p>
      <p>Date: ${new Date().toLocaleDateString()}</p>
    </div>
    <button onclick="showChapters()" style="width: 100%;">Start New Module</button>
  `);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = 'en-US';

function setupSpeech(type) {
  recognition.onresult = (e) => {
    let transcript = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      transcript += e.results[i][0].transcript;
    }
    const chatBox = document.getElementById('chatBox');
    chatBox.innerHTML += `<div class="message user-msg">${transcript}</div>`;
    chatBox.innerHTML += `<div class="message bot-msg">Great question! That's an important concept in ${currentChapter.name}.</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
    const msg = new SpeechSynthesisUtterance('Great question!');
    window.speechSynthesis.speak(msg);
  };
}

function micPractice() { recognition.start(); }
function micDoubt() { recognition.start(); }

showChapters();
