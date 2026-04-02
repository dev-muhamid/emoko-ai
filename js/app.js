/**
 * Emoko App — Main UI Controller
 */

const app = document.getElementById('app');
const engine = new StoryEngine();
const session = new SessionManager();

// ===== HELPERS =====
function $(selector) { return document.querySelector(selector); }
function $$(selector) { return document.querySelectorAll(selector); }

function html(strings, ...values) {
  return strings.reduce((result, str, i) => result + str + (values[i] || ''), '');
}

function textToParagraphs(text) {
  if (Array.isArray(text)) return text;
  return text.split('\n').filter(p => p.trim());
}

function renderParagraphs(paragraphs) {
  return paragraphs.map(p => `<p>${p}</p>`).join('');
}

function renderSceneVisual(category, sceneKey, emoji, description) {
  const story = engine.currentStory;
  const imagePath = story.sceneImages && story.sceneImages[sceneKey];

  return `
    <div class="scene-visual ${category}">
      ${imagePath ? `<img class="scene-image" src="${imagePath}" alt="${description}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
      <span class="scene-emoji" style="display:none;">${emoji}</span>` :
      `<span class="scene-emoji">${emoji}</span>`}
      <span class="scene-description">${description}</span>
    </div>
  `;
}

// ===== ANIMATIONS =====
function createPopBurst(container) {
  const burst = document.createElement('div');
  burst.className = 'pop-burst';
  const colors = ['#EF9F27', '#FAC775', '#1D9E75', '#D85A30', '#7B61C1', '#5B8DB8'];

  for (let i = 0; i < 12; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const angle = (i / 12) * Math.PI * 2;
    const distance = 60 + Math.random() * 40;
    particle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
    particle.style.background = colors[i % colors.length];
    particle.style.animationDelay = `${Math.random() * 0.2}s`;
    burst.appendChild(particle);
  }

  container.appendChild(burst);
  setTimeout(() => burst.remove(), 1000);
}

function createConfetti() {
  const overlay = document.createElement('div');
  overlay.className = 'particle-overlay';
  const colors = ['#EF9F27', '#FAC775', '#1D9E75', '#D85A30', '#7B61C1', '#F5A623'];

  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 2}s`;
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.width = `${6 + Math.random() * 8}px`;
    piece.style.height = `${6 + Math.random() * 8}px`;
    overlay.appendChild(piece);
  }

  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), 4000);
}

function createLeafFall() {
  const overlay = document.createElement('div');
  overlay.className = 'particle-overlay';
  const leaves = ['🍂', '🍃', '🌿', '🪶'];

  for (let i = 0; i < 15; i++) {
    const leaf = document.createElement('div');
    leaf.className = 'leaf-piece';
    leaf.textContent = leaves[Math.floor(Math.random() * leaves.length)];
    leaf.style.left = `${Math.random() * 100}%`;
    leaf.style.animationDelay = `${Math.random() * 3}s`;
    leaf.style.animationDuration = `${3 + Math.random() * 3}s`;
    overlay.appendChild(leaf);
  }

  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), 6000);
}

// ===== SCREENS =====

function showHomeScreen() {
  const categoryCards = CATEGORIES.map(cat => `
    <div class="category-card ${cat.cssClass}" tabindex="0" role="button"
         aria-label="Choose ${cat.name} category with ${cat.character}"
         onclick="selectCategory('${cat.key}')"
         onkeydown="if(event.key==='Enter')selectCategory('${cat.key}')">
      <span class="category-emoji">${cat.emoji}</span>
      <span class="category-name">${cat.name}</span>
      <span class="category-character">${cat.character}</span>
    </div>
  `).join('');

  app.innerHTML = `
    <div class="screen home-screen">
      <div class="app-logo">
        <div class="miko-avatar-home">🤖</div>
        <h1>Emoko</h1>
        <div class="subtitle">by Miko</div>
      </div>
      <p class="home-prompt">How are you feeling today? Pick an emotion!</p>
      <div class="category-grid">
        ${categoryCards}
      </div>
      ${session.currentRound > 0 ? `<p class="rounds-note">Round ${session.currentRound + 1} of ${session.maxRounds}</p>` : ''}
    </div>
  `;
}

function selectCategory(categoryKey) {
  engine.loadStory(categoryKey);
  showOpening();
}

function showOpening() {
  const story = engine.currentStory;
  const opening = engine.getOpening();
  const category = engine.currentCategory;

  app.innerHTML = `
    <div class="screen story-screen">
      <div class="story-header">
        <span class="story-category-badge ${category}">${story.category}</span>
        <span class="story-title">${story.title}</span>
        <div class="story-progress">
          <div class="progress-dot active"></div>
          <div class="progress-dot"></div>
          <div class="progress-dot"></div>
        </div>
      </div>

      ${renderSceneVisual(category, 'opening', opening.sceneEmoji, opening.sceneDesc)}

      <div class="miko-narrator">
        <div class="miko-avatar-small">🤖</div>
        <div class="narrator-content">
          <div class="narrator-label">Miko narrates...</div>
          <div class="narrator-text">
            ${renderParagraphs(opening.paragraphs)}
          </div>
        </div>
      </div>

      <button class="continue-btn" onclick="showDecisionPoint()">Continue</button>
    </div>
  `;

  // Pop burst on the scene visual
  setTimeout(() => {
    const visual = document.querySelector('.scene-visual');
    if (visual) createPopBurst(visual);
  }, 600);
}

function showDecisionPoint() {
  const story = engine.currentStory;
  const dp = engine.getCurrentDecisionPoint();
  const category = engine.currentCategory;

  const progressDots = [0, 1, 2].map(i => {
    let cls = 'progress-dot';
    if (i < engine.decisionIndex) cls += ' completed';
    else if (i === engine.decisionIndex) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');

  app.innerHTML = `
    <div class="screen story-screen">
      <div class="story-header">
        <span class="story-category-badge ${category}">${story.category}</span>
        <span class="story-title">${story.title}</span>
        <div class="story-progress">${progressDots}</div>
      </div>

      ${renderSceneVisual(category, 'dp' + (dp.index + 1), dp.sceneEmoji, dp.sceneDesc)}

      <div class="decision-section">
        <div class="miko-question">
          <div class="miko-avatar-small">🤖</div>
          <div class="narrator-content">
            <div class="narrator-label">Miko asks...</div>
            <div class="question-text">${dp.question}</div>
          </div>
        </div>

        <div class="choice-container">
          <button class="choice-btn" onclick="handleChoice('A', this)" tabindex="0">
            <span class="choice-label">A</span>
            ${dp.options.A}
          </button>
          <button class="choice-btn" onclick="handleChoice('B', this)" tabindex="0">
            <span class="choice-label">B</span>
            ${dp.options.B}
          </button>
        </div>
      </div>
    </div>
  `;
}

function handleChoice(choice, btnElement) {
  // Disable both buttons
  const buttons = document.querySelectorAll('.choice-btn');
  buttons.forEach(btn => {
    btn.disabled = true;
    btn.style.pointerEvents = 'none';
  });

  // Highlight selected
  btnElement.classList.add('selected');

  // Pop burst on selected button
  createPopBurst(btnElement);

  // After a brief pause, show bridge or ending
  setTimeout(() => {
    engine.choices.push(choice);

    // If this was the 3rd choice, go straight to ending
    if (engine.choices.length >= 3) {
      engine.decisionIndex = 3;
      showEnding();
      return;
    }

    // Otherwise show the bridge text
    const bridge = engine.getBridge();
    engine.decisionIndex++;
    showBridge(bridge);
  }, 800);
}

function showBridge(bridge) {
  const story = engine.currentStory;
  const category = engine.currentCategory;

  const progressDots = [0, 1, 2].map(i => {
    let cls = 'progress-dot';
    if (i < engine.decisionIndex) cls += ' completed';
    else if (i === engine.decisionIndex) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');

  app.innerHTML = `
    <div class="screen story-screen">
      <div class="story-header">
        <span class="story-category-badge ${category}">${story.category}</span>
        <span class="story-title">${story.title}</span>
        <div class="story-progress">${progressDots}</div>
      </div>

      <div class="miko-narrator">
        <div class="miko-avatar-small">🤖</div>
        <div class="narrator-content">
          <div class="narrator-label">Miko narrates...</div>
          <div class="narrator-text">
            ${renderParagraphs(bridge.paragraphs)}
          </div>
        </div>
      </div>

      <button class="continue-btn" onclick="advanceStory()">Continue</button>
    </div>
  `;
}

function advanceStory() {
  if (engine.decisionIndex >= 3) {
    showEnding();
  } else {
    showDecisionPoint();
  }
}

function showEnding() {
  const story = engine.currentStory;
  const category = engine.currentCategory;
  const ending = engine.getEnding();
  const paragraphs = textToParagraphs(ending.text);

  // Determine visual overlay
  if (ending.endingType === 'positive') {
    setTimeout(createConfetti, 500);
  } else if (ending.endingType === 'negative') {
    setTimeout(createLeafFall, 500);
  }

  let bgClass = category;

  app.innerHTML = `
    <div class="screen ending-screen">
      <div class="story-header">
        <span class="story-category-badge ${category}">${story.category}</span>
        <span class="story-title">${story.title}</span>
        <div class="story-progress">
          <div class="progress-dot completed"></div>
          <div class="progress-dot completed"></div>
          <div class="progress-dot completed"></div>
        </div>
      </div>

      ${renderSceneVisual(bgClass, ending.endingType === 'positive' ? 'endingPositive' : ending.endingType === 'neutral' ? 'endingNeutral' : 'endingNegative', ending.sceneEmoji, ending.tone)}

      <div class="ending-text">
        ${renderParagraphs(paragraphs)}
      </div>

      <button class="continue-btn" onclick="showClosing()">Finish Story</button>
    </div>
  `;
}

function showClosing() {
  // Save session data
  const sessionData = engine.getSessionData();
  session.addRound(sessionData);

  const canPlay = session.canPlayAgain;

  app.innerHTML = `
    <div class="screen closing-screen">
      <div class="miko-avatar-large">🤖</div>

      <div class="closing-message">
        Great job! You completed the story!<br/>
        That was a wonderful adventure we shared together!
      </div>

      <div class="closing-buttons">
        ${canPlay ? `
          <button class="play-again-btn" onclick="playAgain()">Play Again!</button>
          <p class="rounds-note">Round ${session.currentRound} of ${session.maxRounds} completed</p>
        ` : `
          <p class="rounds-note">You've completed both rounds! Great work!</p>
        `}
        <button class="download-report-btn" onclick="downloadReport()">Download Parent Report (PDF)</button>
      </div>
    </div>
  `;

  // Confetti for celebration
  setTimeout(createConfetti, 300);
}

function playAgain() {
  engine.reset();
  showHomeScreen();
}

function downloadReport() {
  const reportData = session.getFullReport();
  generateReport(reportData);
}

// ===== INIT =====
showHomeScreen();
