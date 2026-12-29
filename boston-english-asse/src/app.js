
const slides = [
  { title: "Restaurant Complaints", sub: "Speak up politely. Solve problems confidently.", tag: "A2 ADVANCED", icon: "utensils" },
  { title: "Warm-up: Restaurant Complaints", sub: "Match each complaint with the best response.", tag: "LET’S GET STARTED", icon: "message-circle" },
  { title: "Neighbour Complaints: Match Up", sub: "Match each complaint with the correct response.", tag: "PRACTICE 1", icon: "message-circle" },
  { title: "A conversation at a restaurant", sub: "Listen to how a waiter handles a customer’s problem.", tag: "LISTEN & LEARN", icon: "headphones" },
  { title: "Check your understanding", sub: "Choose the best answer based on the conversation.", tag: "QUICK QUIZ", icon: "circle-help" },
  { title: "New vocabulary", sub: "Learn useful words for talking about food and service.", tag: "BUILD YOUR VOCABULARY", icon: "book-open" },
  { title: "Apologies in a restaurant", sub: "Learn how to apologize, accept an apology, or refuse one.", tag: "USEFUL LANGUAGE", icon: "message-circle" },
  { title: "Put the complaint in order", sub: "Rearrange the words to make clear, natural sentences.", tag: "YOUR TURN", icon: "list-checks" }
];

const vocab = [
  ["undercooked", "not cooked enough"], ["dish", "a type of prepared food"],
  ["kitchen", "the place where food is cooked"], ["chef", "the main cook in a restaurant"],
  ["patience", "waiting calmly"], ["offer", "to give something"],
  ["free drink", "a drink with no cost"], ["bill", "the paper showing the total cost"],
  ["remove from the bill", "not charge money for something"], ["make sure", "check carefully"]
];

const dialogue = [
  ["Customer", "Excuse me. Could I tell you something about my food?"],
  ["Waiter", "Of course. What’s the problem?"],
  ["Customer", "My chicken pasta is cold and the chicken looks a little undercooked."],
  ["Waiter", "I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen."],
  ["Customer", "Thank you."],
  ["Waiter", "Would you like the same dish again or something different?"],
  ["Customer", "The same dish is fine, but please make sure it’s cooked well."],
  ["Waiter", "No problem. I’ll tell the chef. Thank you for your patience."],
  ["Customer", "Thanks for helping."],
  ["Waiter", "While you wait, can I offer you a free drink? Maybe a soft drink or some water?"],
  ["Customer", "A glass of water would be great. Thank you."],
  ["Waiter", "Of course. I’ll bring that right away."],
  ["Waiter", "Here is your new chicken pasta. Could you check if it’s okay now?"],
  ["Customer", "Yes, it’s hot and tastes good now."],
  ["Waiter", "Wonderful. We also removed it from your bill."],
  ["Customer", "Oh, thank you very much."],
  ["Waiter", "You’re welcome. Enjoy the rest of your meal."]
];

const questions = [
  { q: "What was wrong with the pasta?", opts: ["It was too spicy", "It was cold", "It was expensive"], a: 1, why: "The customer said the chicken pasta was cold and the chicken looked undercooked." },
  { q: "What did the waiter offer the customer?", opts: ["A dessert", "A free drink", "Another table"], a: 1, why: "The waiter offered a free drink while the customer waited." },
  { q: "What happened at the end?", opts: ["The customer left angry", "The food stayed cold", "The restaurant removed the dish from the bill"], a: 2, why: "The waiter said they had removed the dish from the bill." }
];

const complaintPairs = [
  { complaint: "My food is cold.", response: "I’m sorry about that. I’ll ask the kitchen to heat it up." },
  { complaint: "There is a mistake with my order.", response: "I apologize. Let me check your order." },
  { complaint: "The music is too loud.", response: "I understand. I’ll see what I can do." },
  { complaint: "My table is dirty.", response: "I’m sorry. I’ll ask someone to clean it right away." }
];

const neighbourPairs = [
  { complaint: "Your music is very loud at night. Could you please turn it down?", response: "Sorry! I’m having a small party tonight, but I’ll lower the music." },
  { complaint: "Your dog keeps barking very early in the morning. I can’t sleep well.", response: "I’m sorry about that. I’ll try to keep the dog inside at night." },
  { complaint: "There is a bad smell coming from your apartment sometimes.", response: "Oh, I didn’t realize that. I’ll check the problem." },
  { complaint: "Could you please stop parking in front of my garage?", response: "I’m really sorry. I’ll park somewhere else from now on." },
  { complaint: "The washing machine is very loud every evening. Can you do the laundry earlier?", response: "Of course. That is a good idea. I will try to finish before 8 p.m." }
];

const practiceSentences = [
  { words: ["This", "dish", "is", "too", "spicy."], answer: "This dish is too spicy." },
  { words: ["There’s", "a", "mistake", "with", "my", "order."], answer: "There’s a mistake with my order." },
  { words: ["The", "chicken", "sandwich", "is", "too", "spicy."], answer: "The chicken sandwich is too spicy." },
  { words: ["The", "food", "is", "completely", "cold."], answer: "The food is completely cold." },
  { words: ["The", "steak", "is", "overcooked."], answer: "The steak is overcooked." },
  { words: ["The", "steak", "is", "undercooked."], answer: "The steak is undercooked." },
  { words: ["This", "is", "the", "wrong", "order."], answer: "This is the wrong order." }
];

const state = {
  active: 0, menu: false, matches: {}, neighbourMatches: {}, answers: {},
  checked: false, ordered: {}, showTranscript: true, quizStarted: false,
  quizSeconds: 0, slideTimes: {}, shuffledComplaints: [], shuffledNeighbours: [],
  shuffledSentences: []
};

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

state.shuffledComplaints = shuffleArray(complaintPairs.map((x, i) => ({ response: x.response, originalIndex: i })));
state.shuffledNeighbours = shuffleArray(neighbourPairs.map((x, i) => ({ response: x.response, originalIndex: i })));
state.shuffledSentences = practiceSentences.map(s => ({ ...s, words: shuffleArray(s.words) }));

const root = document.getElementById("root");
const icon = (name, size = 18) => `<i data-lucide="${name}" width="${size}" height="${size}"></i>`;
const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = seconds => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
const progress = () => Math.round(((state.active + 1) / slides.length) * 100);
const score = () => Object.entries(state.answers).filter(([i, v]) => questions[Number(i)].a === v).length;
const answeredCount = () => Object.keys(state.answers).length;
const mistakeCount = () => Object.entries(state.answers).filter(([i, v]) => questions[Number(i)].a !== v).length;
const restaurantCorrectCount = () => complaintPairs.filter((_, i) => Number(state.matches[i]) === i).length;
const neighbourCorrectCount = () => neighbourPairs.filter((_, i) => Number(state.neighbourMatches[i]) === i).length;

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function go(n) {
  state.active = Math.max(0, Math.min(slides.length - 1, n));
  state.menu = false;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHeader() {
  const current = slides[state.active];
  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">${icon("book-open", 19)}</div>
        <div><b>Boston English Center</b><span>LEARN • PRACTICE • GROW</span></div>
      </div>
      <div class="top-center">
        <button class="top-btn" data-action="previous" ${state.active === 0 ? "disabled" : ""}>${icon("arrow-left", 15)} Previous</button>
        <div class="slide-count">${String(state.active + 1).padStart(2, "0")} <i>/</i> ${String(slides.length).padStart(2, "0")}</div>
        <button class="top-btn next-top" data-action="next" ${state.active === slides.length - 1 ? "disabled" : ""}>Next slide ${icon("arrow-right", 15)}</button>
      </div>
      <button class="mobile-menu" data-action="menu">${icon("menu")}</button>
      <div class="top-label">A2 · ADULTS</div>
    </header>`;
}

function renderSidebar() {
  return `
    <aside class="sidebar ${state.menu ? "open" : ""}">
      <div class="side-heading"><span>YOUR LESSON</span><b>Lesson navigation</b></div>
      <div class="side-progress">
        <div class="progress-meta"><span>YOUR PROGRESS</span><b>${progress()}%</b></div>
        <div class="progress-track"><span style="width:${progress()}%"></span></div>
      </div>
      <nav>
        ${slides.map((s, i) => `
          <button class="nav-item ${state.active === i ? "selected" : ""}" data-action="go" data-slide="${i}">
            <span class="nav-num">${String(i + 1).padStart(2, "0")}</span>
            <span class="nav-copy"><b>${s.title}</b><small>${s.tag}</small></span>
            ${state.active === i ? '<span class="active-dot"></span>' : ""}
          </button>`).join("")}
      </nav>
      <div class="side-bottom">
        <div class="tip-card">${icon("sparkles", 17)}<b>Little by little</b><p>Practice each activity and build your confidence in English.</p></div>
        <div class="side-foot"><span>© 2026 Boston English Center</span><span>ENGLISH · A2</span></div>
      </div>
    </aside>`;
}

function renderLessonHead() {
  const s = slides[state.active];
  return `
    <div class="breadcrumb">${icon("home", 14)}<span>Free English Materials</span><b>/</b><span>Common Complaints</span></div>
    <div class="lesson-head">
      <div><div class="eyebrow"><span class="eyebrow-dot"></span>${s.tag}</div><h1>${s.title}</h1><p>${s.sub}</p></div>
      <div style="display:flex;align-items:center;gap:12px">
        <div class="quiz-stat" style="background:#101a2e;border:1px solid #2b3853;border-radius:12px;padding:8px 12px" aria-label="Time on this slide: ${fmt(state.slideTimes[state.active] || 0)}">
          <span class="stat-icon time-icon">${icon("clock-3", 17)}</span>
          <div><small>SLIDE TIME</small><b id="slide-time">${fmt(state.slideTimes[state.active] || 0)}</b></div>
        </div>
        <div class="head-icon">${icon(s.icon, 29)}</div>
      </div>
    </div>`;
}

function renderIntro() {
  return `<section class="hero-card">
    <div class="hero-copy"><span class="pill">A2 ADVANCED · UNIT 4</span>
      <h2>Handle complaints.<br><em>Make things right.</em></h2>
      <p>Learn practical English for restaurant situations — from explaining a problem to responding politely and finding a solution.</p>
      <div class="hero-actions"><button class="primary" data-action="go" data-slide="1">Start lesson ${icon("arrow-right", 17)}</button><span>${icon("clock-3", 15)} 15–20 min</span></div>
      <div class="hero-stats"><div><b>08</b><span>Slides</span></div><div><b>05</b><span>Activities</span></div><div><b>A2</b><span>Level</span></div></div>
    </div>
    <div class="hero-art"><div class="art-glow"></div><div class="plate">${icon("utensils", 56)}</div><div class="food food-one">🍝</div><div class="food food-two">🥗</div><div class="speech-bubble">“Excuse me, there’s a problem…”</div><div class="hero-caption">${icon("chef-hat", 17)} Real-life English</div></div>
  </section>`;
}

function renderMatchRows(pairs, selected, shuffled, type) {
  return pairs.map((p, i) => `<div class="match-row">
    <div class="complaint"><span class="tiny-label">${type === "neighbour" ? "TENANT SAYS" : "CUSTOMER SAYS"}</span><b>“${p.complaint}”</b></div>
    <div class="match-arrow">${icon("arrow-right", 18)}</div>
    <div class="response"><span class="tiny-label">${type === "neighbour" ? "NEIGHBOUR RESPONDS" : "YOUR RESPONSE"}</span>
      <select data-match="${type}" data-index="${i}">
        <option value="">Choose a response…</option>
        ${shuffled.map(item => `<option value="${item.originalIndex}" ${String(selected[i] ?? "") === String(item.originalIndex) ? "selected" : ""}>${item.response}</option>`).join("")}
      </select>
      ${selected[i] !== undefined ? `<small class="${Number(selected[i]) === i ? "good" : "bad"}">${Number(selected[i]) === i ? "Correct match!" : "Try another response"}</small>` : ""}
    </div>
  </div>`).join("");
}

function renderWarmup() {
  const count = restaurantCorrectCount();
  return `<section class="content-grid"><div class="panel main-panel">
    <div class="panel-top"><div><span class="section-kicker">01 · WARM-UP</span><h2>What would you say?</h2><p>Choose the most helpful response for each complaint.</p></div><span class="activity-icon">${icon("message-circle")}</span></div>
    <div class="match-list">${renderMatchRows(complaintPairs, state.matches, state.shuffledComplaints, "restaurant")}</div>
    <div class="activity-footer"><span>${count} of 4 matched</span><button class="outline" data-action="reset-matches">${icon("rotate-ccw", 15)} Reset</button></div>
    ${count === 4 ? `<div class="result-banner perfect">${icon("trophy", 20)}<div><b>Excellent work!</b><span>You matched all four restaurant complaints correctly!</span></div></div>` : ""}
  </div>
  <aside class="panel side-note"><div class="note-icon">${icon("sparkles")}</div><h3>Think before you answer</h3><p>A good response is polite, calm, and focused on solving the problem.</p><div class="example-quote">“I’m sorry about that. Let me see what I can do.”</div><button class="text-btn" data-action="speak" data-text="I’m sorry about that. Let me see what I can do.">${icon("volume-2", 16)} Listen to example</button></aside></section>`;
}

function renderNeighbours() {
  const count = neighbourCorrectCount();
  return `<section class="panel main-panel"><div class="panel-top"><div><span class="section-kicker">02 · PRACTICE 1</span><h2>Neighbour Complaints: Match Up</h2><p>Match each complaint with the correct response.</p></div><span class="activity-icon">${icon("message-circle")}</span></div>
    <div class="match-list">${renderMatchRows(neighbourPairs, state.neighbourMatches, state.shuffledNeighbours, "neighbour")}</div>
    <div class="activity-footer"><span>${count} of 5 matched</span><button class="outline" data-action="reset-neighbours">${icon("rotate-ccw", 15)} Reset</button></div>
    ${count === 5 ? `<div class="result-banner perfect">${icon("trophy", 20)}<div><b>Excellent work!</b><span>You matched all five neighbour complaints correctly!</span></div></div>` : ""}
  </section>`;
}

function renderListening() {
  return `<section class="panel dialogue-panel"><div class="panel-top"><div><span class="section-kicker">03 · LISTENING</span><h2>A problem with the pasta</h2><p>Let’s watch this video &amp; do the quiz:</p><h3>Restaurant Complaints</h3></div><button class="outline" data-action="transcript">${state.showTranscript ? "Hide" : "Show"} transcript ${icon("chevron-down", 15)}</button></div>
    <div class="scene-card"><div class="scene-illustration"><div class="restaurant-window"><span></span><span></span><span></span></div><div class="table-line"></div><div class="scene-people"><div class="person customer"><div class="head">🙂</div><div class="body blue"></div></div><div class="person waiter"><div class="head">😊</div><div class="body green"></div></div></div><div class="scene-table"><span>🍝</span><span>🥤</span></div></div><div class="scene-caption"><span class="live-dot"></span>RESTAURANT · CUSTOMER SERVICE<b>2:10</b></div></div>
    ${state.showTranscript ? `<div class="transcript">${dialogue.map(([who, line]) => `<div class="dialogue-line ${who === "Customer" ? "customer-line" : "waiter-line"}"><span class="speaker">${who === "Customer" ? "C" : "W"}</span><div><b>${who}</b><p>${line}</p></div><button aria-label="Listen" data-action="speak" data-text="${esc(line)}">${icon("volume-2", 16)}</button></div>`).join("")}</div>` : ""}
    <div class="activity-footer"><span>${icon("headphones", 15)} Tip: Listen and repeat each sentence.</span><button class="primary small" data-action="go" data-slide="4">Continue to quiz ${icon("arrow-right", 15)}</button></div>
  </section>`;
}

function renderQuiz() {
  const answered = answeredCount();
  return `<section class="panel quiz-panel"><div class="quiz-heading"><div><span class="section-kicker">04 · VIDEO QUIZ</span><h2>Did you catch the details?</h2><p>Answer all three questions about the restaurant conversation.</p></div><span class="quiz-instruction">Choose the best answer</span></div>
    <div class="quiz-stats">
      <div class="quiz-stat"><span class="stat-icon progress-icon">${icon("list-checks", 19)}</span><div><small>PROGRESS</small><b>${answered}/${questions.length}</b></div></div>
      <div class="quiz-stat"><span class="stat-icon correct-icon">${icon("check", 20)}</span><div><small>CORRECT</small><b>${state.checked ? score() : 0}</b></div></div>
      <div class="quiz-stat"><span class="stat-icon mistake-icon">${icon("x", 20)}</span><div><small>MISTAKES</small><b>${state.checked ? mistakeCount() : 0}</b></div></div>
      <div class="quiz-stat"><span class="stat-icon time-icon">${icon("clock-3", 19)}</span><div><small>TIME</small><b id="quiz-time">${fmt(state.quizSeconds)}</b></div></div>
    </div>
    <div class="quiz-progress-wrap"><div class="quiz-progress-label"><span>YOUR PROGRESS</span><b>${Math.round(answered / questions.length * 100)}%</b></div><div class="quiz-progress"><span style="width:${answered / questions.length * 100}%"></span></div></div>
    ${questions.map((q, i) => `<div class="question"><div class="question-title"><span>0${i + 1}</span><b>${q.q}</b></div><div class="options">${q.opts.map((o, j) => `<button class="option ${state.answers[i] === j ? "chosen" : ""} ${state.checked && j === q.a ? "correct" : ""} ${state.checked && state.answers[i] === j && j !== q.a ? "incorrect" : ""}" data-action="answer" data-question="${i}" data-choice="${j}" ${state.checked ? "disabled" : ""}><span class="option-letter">${String.fromCharCode(65 + j)}</span>${o}${state.checked && j === q.a ? icon("check", 16) : ""}</button>`).join("")}</div>${state.checked ? `<p class="explanation">${q.why}</p>` : ""}</div>`).join("")}
    <div class="activity-footer"><button class="outline" data-action="reset-quiz">${icon("rotate-ccw", 15)} Restart quiz</button><button class="primary" data-action="check-quiz" ${answered !== questions.length || state.checked ? "disabled" : ""}>Check answers ${icon("check", 16)}</button></div>
    ${state.checked ? `<div class="result-banner ${score() === 3 ? "perfect" : ""}">${icon("trophy", 20)}<div><b>${score() === 3 ? "Excellent work!" : score() === 2 ? "Good effort!" : "Keep practising!"}</b><span>You got ${score()} out of 3 answers correct in ${fmt(state.quizSeconds)}.</span></div></div>` : ""}
  </section>`;
}

function renderVocab() {
  return `<section class="panel vocab-panel"><div class="panel-top"><div><span class="section-kicker">05 · VOCABULARY</span><h2>Words to know</h2><p>Tap the speaker icon to hear each word.</p></div><span class="activity-icon">${icon("book-open")}</span></div>
    <div class="vocab-grid">${vocab.map(([word, meaning], i) => `<div class="vocab-card"><div class="vocab-index">${String(i + 1).padStart(2, "0")}</div><div class="vocab-word">${word}</div><p>${meaning}</p><button data-action="speak" data-text="${word}" aria-label="Listen to ${word}">${icon("volume-2", 16)}</button></div>`).join("")}</div>
    <div class="vocab-tip">${icon("sparkles", 17)}<span><b>Learning tip:</b> Say each new word aloud, then use it in a sentence.</span></div>
  </section>`;
}

function renderLanguage() {
  const card = (cls, number, title, description, quote, items, iconName) => `<div class="language-card ${cls}"><div class="language-head"><span>${number}</span><b>${icon(iconName, 16)} ${title}</b></div><p class="language-desc">${description}</p><div class="quote">“${quote}”</div><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  return `<section class="language-layout"><div class="panel language-panel"><div class="panel-top"><div><span class="section-kicker">06 · USEFUL LANGUAGE</span><h2>Apologies &amp; responses</h2><p>Choose the right expression for each situation.</p></div></div>
    <div class="language-cards">
      ${card("apology", "01", "Apologizing", "The staff apologizes for the problem.", "I’m very sorry about that.", ["I apologize for the mistake.", "That’s our fault.", "I’m sorry we didn’t meet your expectations.", "Please accept our apologies."], "x")}
      ${card("accept", "02", "Accepting", "The customer accepts the apology.", "That’s okay, thank you.", ["Thank you.", "I appreciate your apology.", "It’s alright.", "No worries."], "check")}
      ${card("refuse", "03", "Refusing", "The customer is still not satisfied.", "I’m still not happy with this.", ["That’s not acceptable.", "I don’t think that’s enough.", "I would like a better solution.", "I’m disappointed."], "x")}
    </div>
    <div class="activity-footer"><span>Practice saying the expressions politely.</span><button class="outline" data-action="speak" data-text="I’m very sorry about that. I appreciate your apology. I would like a better solution.">${icon("volume-2", 15)} Listen to phrases</button></div>
  </div><aside class="panel side-note language-note"><div class="note-icon">${icon("mic", 20)}</div><h3>Speak with confidence</h3><p>Your tone is important. Stay calm, use polite expressions, and explain the problem clearly.</p><div class="example-quote">“I appreciate your apology, but I would like a better solution.”</div><button class="text-btn" data-action="speak" data-text="I appreciate your apology, but I would like a better solution.">${icon("volume-2", 16)} Hear pronunciation</button></aside></section>`;
}

function renderPractice() {
  const correctCount = practiceSentences.filter((s, i) => (state.ordered[i] || []).join(" ") === s.answer).length;
  return `<section class="panel practice-panel"><div class="panel-top"><div><span class="section-kicker">07 · SENTENCE BUILDER</span><h2>Unjumble the sentences</h2><p>Tap the words in the correct order to build each sentence.</p></div><span class="activity-icon">${icon("list-checks")}</span></div>
    <div class="practice-list">${state.shuffledSentences.map((s, i) => {
      const picked = state.ordered[i] || [];
      const done = picked.length === s.words.length;
      const correct = done && picked.join(" ") === s.answer;
      const used = {};
      picked.forEach(w => used[w] = (used[w] || 0) + 1);
      return `<div class="practice-item"><div class="practice-title"><span>0${i + 1}</span><b>Build the sentence</b>${correct ? `<span class="correct-label">${icon("check", 13)} Correct</span>` : ""}</div>
        <div class="answer-zone">${picked.length ? picked.map((w, j) => `<button class="picked-word" data-action="remove-word" data-sentence="${i}" data-word-index="${j}">${w} ${icon("x", 12)}</button>`).join("") : '<span class="placeholder">Tap the words below in order…</span>'}</div>
        <div class="word-bank">${s.words.map((w, j) => { const total = s.words.slice(0, j + 1).filter(x => x === w).length; return `<button data-action="pick-word" data-sentence="${i}" data-word-index="${j}" ${used[w] >= s.words.filter(x => x === w).length || (s.words.slice(0, j).filter(x => x === w).length < used[w]) ? "disabled" : ""}>${w}</button>`; }).join("")}</div>
        ${done && !correct ? '<div class="try-again">Not quite — tap a word above to remove it and try again.</div>' : ""}
      </div>`;
    }).join("")}</div>
    <div class="activity-footer"><span>${correctCount} of 7 sentences correct</span><button class="outline" data-action="reset-ordered">${icon("rotate-ccw", 15)} Reset all</button></div>
  </section>`;
}

function renderSlide() {
  switch (state.active) {
    case 0: return renderIntro();
    case 1: return renderWarmup();
    case 2: return renderNeighbours();
    case 3: return renderListening();
    case 4: return renderQuiz();
    case 5: return renderVocab();
    case 6: return renderLanguage();
    case 7: return renderPractice();
    default: return "";
  }
}

function render() {
  root.innerHTML = `${renderHeader()}<div class="layout">${renderSidebar()}<main class="main">${renderLessonHead()}${renderSlide()}
    <footer class="page-footer"><span>Keep going — every sentence makes you more confident.</span><div class="footer-nav">
      <button data-action="previous" ${state.active === 0 ? "disabled" : ""}>${icon("arrow-left", 15)} Previous</button>
      <button class="primary" data-action="${state.active === slides.length - 1 ? "restart" : "next"}">${state.active === slides.length - 1 ? "Back to start" : "Next slide"} ${icon("arrow-right", 15)}</button>
    </div></footer></main></div>`;
  if (window.lucide) window.lucide.createIcons();
}

root.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "previous") go(state.active - 1);
  else if (action === "next") go(state.active + 1);
  else if (action === "restart") go(0);
  else if (action === "go") go(Number(button.dataset.slide));
  else if (action === "menu") { state.menu = !state.menu; render(); }
  else if (action === "speak") speak(button.dataset.text || "");
  else if (action === "reset-matches") { state.matches = {}; render(); }
  else if (action === "reset-neighbours") { state.neighbourMatches = {}; render(); }
  else if (action === "transcript") { state.showTranscript = !state.showTranscript; render(); }
  else if (action === "answer") {
    state.answers[button.dataset.question] = Number(button.dataset.choice);
    state.quizStarted = true; state.checked = false; render();
  } else if (action === "check-quiz") { state.checked = true; render(); }
  else if (action === "reset-quiz") {
    state.answers = {}; state.checked = false; state.quizStarted = false; state.quizSeconds = 0; render();
  } else if (action === "reset-ordered") { state.ordered = {}; render(); }
  else if (action === "pick-word") {
    const i = Number(button.dataset.sentence), j = Number(button.dataset.wordIndex);
    const picked = state.ordered[i] || [];
    const word = state.shuffledSentences[i].words[j];
    const usedBefore = state.shuffledSentences[i].words.slice(0, j).filter(x => x === word).length;
    const alreadyPicked = picked.filter(x => x === word).length;
    if (alreadyPicked <= usedBefore) state.ordered[i] = [...picked, word];
    render();
  } else if (action === "remove-word") {
    const i = Number(button.dataset.sentence), j = Number(button.dataset.wordIndex);
    state.ordered[i] = (state.ordered[i] || []).filter((_, index) => index !== j);
    render();
  }
});

root.addEventListener("change", event => {
  const select = event.target;
  if (select.matches("[data-match]")) {
    const i = select.dataset.index;
    const target = select.dataset.match === "restaurant" ? state.matches : state.neighbourMatches;
    if (select.value === "") delete target[i];
    else target[i] = select.value;
    render();
  }
});

setInterval(() => {
  state.slideTimes[state.active] = (state.slideTimes[state.active] || 0) + 1;
  if (state.active === 4 && state.quizStarted && !state.checked) state.quizSeconds++;
  const slideTime = document.getElementById("slide-time");
  if (slideTime) slideTime.textContent = fmt(state.slideTimes[state.active]);
  const quizTime = document.getElementById("quiz-time");
  if (quizTime) quizTime.textContent = fmt(state.quizSeconds);
}, 1000);

render();
