// scripts/script.js
const defaultConfig = {
  site_title: "Viberance",
  hero_title: "hey, i'm arya ✨",
  hero_subtitle: "making wallpapers that actually match your vibe (and helping solve a mystery)",
  about_title: "the story behind viberance",
  quiz_title: "find your aesthetic",
  library_title: "the inspiration vault",
  order_title: "let's create something amazing",
  contact_title: "let's chat!",
  background_color: "#f8f9fa",
  surface_color: "#a9d1e9",
  text_color: "#2d3748",
  primary_action_color: "#c9e2f0",
  secondary_action_color: "#d15757",
  font_family: "Inter",
  font_size: 16
};

let currentData = [];
let quizAnswers = {};
let userTheories = [];
let mysteryProgress = {
  clues_found: 0,
  characters_investigated: [],
  theories_explored: [],
  passwords_unlocked: [],
  books_examined: 0,
  evidence_collected: []
};

// Character data for the mystery
const characterData = {
  kaia: {
    name: "Kaia Johnson",
    role: "The Missing",
    description: "Hawaiian • 16 years old",
    personality: "Seemed sweet and innocent, but was actually investigating something big. Faked her 'cinnamon roll' personality as protection.",
    bio: "Kaia was uncovering secrets about the school newspaper's finances. She disappeared after Akari discovered she knew too much. Last seen near the school library.",
    clues: ["Left a note about 'red books'", "Was researching newspaper budgets", "Texted Amrita about meeting at library"],
    secret_clues: [
      "Kaia had a secret Instagram account @truth_seeker_25 where she posted coded messages about the investigation",
      "She was meeting with a journalism teacher from another school for guidance on investigating financial crimes",
      "Kaia's phone had a hidden folder called 'Project Phoenix' with encrypted files about the newspaper funds"
    ],
    hidden_motives: "Was planning to expose the corruption in the school newspaper to protect younger students from being manipulated",
    image: "images/characters/kaia.png",
    color: "#FF6B6B"
  },
  akari: {
    name: "Akari Tanaka",
    role: "The Secret Keeper",
    description: "Japanese • 17 years old • Head of School Newspaper",
    personality: "Bubbly, understanding, good at keeping secrets... too good. Uses her knowledge to manipulate others.",
    bio: "Akari knows everyone's deepest confessions and uses them as leverage. She's actively leading the investigation astray to protect her own secrets.",
    clues: ["Was seen arguing with Kaia", "Controls the narrative", "Her 'helpful' clues lead to dead ends"],
    secret_clues: [
      "Akari has a second phone that she only uses for 'newspaper business' - no one knows the number",
      "She visits the local bank every Friday afternoon exactly at 3:15 PM - always alone",
      "Akari's laptop has military-grade encryption on certain files labeled 'Legacy Project'"
    ],
    hidden_motives: "Using newspaper funds to pay for her grandmother's medical treatments, but the situation spiraled out of control",
    image: "images/characters/akari.png",
    color: "#4ECDC4"
  },
  amrita: {
    name: "Amrita Patel",
    role: "The Heart",
    description: "Indian • 16 years old • Artist",
    personality: "Golden retriever energy, genuinely kind, easily manipulated because she sees the best in everyone.",
    bio: "Amrita is devastated by Kaia's disappearance. Her emotional, colorful journal entries contain real clues mixed with heartfelt confusion.",
    clues: ["Last person Kaia texted", "Her art contains hidden symbols", "Trusts Akari completely"],
    secret_clues: [
      "Amrita's paintings contain hidden messages in the color patterns - she uses a code based on color psychology",
      "She keeps a separate sketchbook of 'suspicious observations' that she doesn't show anyone",
      "Amrita has been secretly learning about forensic accounting to help understand the financial clues"
    ],
    hidden_motives: "Wants to believe the best in everyone, but her intuition is telling her something is wrong with Akari's story",
    image: "images/characters/amrita.png",
    color: "#FFEAA7"
  },
  theo: {
    name: "Theo Martin",
    role: "The Observer",
    description: "French • 15 years old • Youngest of the group",
    personality: "Energetic, brings snacks for everyone, seems scatterbrained but notices small details others miss.",
    bio: "Theo's messy notes app entries contain crucial observations. He saw the argument between Akari and Kaia but didn't realize its importance.",
    clues: ["Witnessed the locker argument", "Notes about suspicious behavior", "Remembers small details"],
    secret_clues: [
      "Theo records audio notes on his phone without people knowing - has hours of conversations",
      "He noticed Akari's pattern of lying about small things that don't matter",
      "Theo has a photographic memory for numbers and remembers seeing budget spreadsheets on Akari's laptop"
    ],
    hidden_motives: "Feels responsible for not speaking up sooner about what he witnessed between Akari and Kaia",
    image: "images/characters/theo.png",
    color: "#A29BFE"
  },
  rhea: {
    name: "Rhea Costas",
    role: "The Analyst",
    description: "Greek • 16 years old • Quiet Genius",
    personality: "Smart, mature, creative. Speaks rarely but when she does, it's important. Rich but humble.",
    bio: "Rhea pieces together patterns others miss. Her minimalist notes contain deep insights into the group dynamics and hidden motives.",
    clues: ["Noticed budget discrepancies", "Questions Akari's narratives", "Sees emotional patterns"],
    secret_clues: [
      "Rhea has been tracking the newspaper's financial patterns using advanced data analysis software",
      "She discovered that Akari has been accessing school financial records after hours",
      "Rhea found evidence that Kaia was being followed in the days before her disappearance"
    ],
    hidden_motives: "Knows more than she's sharing because she's building an airtight case before making accusations",
    image: "images/characters/rhea.png",
    color: "#FD79A8"
  },
  nico: {
    name: "Nico Tanaka",
    role: "The Watcher",
    description: "Japanese • 16 years old • Akari's younger brother",
    personality: "Quiet, observant, teasing. Extremely perceptive but plays the 'sleepy, uninterested' card.",
    bio: "Nico knows his sister better than anyone. His sketchbook contains visual clues about body language and hidden tensions in the group.",
    clues: ["Knows Akari's patterns", "Sketchbook observations", "Notices when people are lying"],
    secret_clues: [
      "Nico has been secretly monitoring his sister's behavior since Kaia disappeared",
      "He found hidden documents in Akari's room but hasn't told anyone yet",
      "Nico knows about Akari's second phone and has been trying to access it"
    ],
    hidden_motives: "Torn between loyalty to his sister and the growing evidence of her involvement in Kaia's disappearance",
    image: "images/characters/nico.png",
    color: "#636e72"
  }
};

// Password system for secret content
const secretPasswords = {
  ".-. . -.. / .-.. . -.. --. . .-.": "unlocks_kaia_secrets",
  ". -- -... . --.. --.. .-.. . -- . -. -": "unlocks_financial_records", 
  ".- -.- .- .-. ..": "unlocks_akari_motives",
  "... . -.-. .-. . - ...": "unlocks_final_clue"
};

// Interactive Features
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
let cursorTrail = [];
let dragCounter = 0;

// Notification System
let notificationContainer = null;

// Data SDK Handler
const dataHandler = {
  onDataChanged(data) {
    currentData = data;
    console.log(`Data updated: ${data.length} records`);
  }
};

// Initialize Data SDK
async function initDataSdk() {
  if (window.dataSdk) {
    const result = await window.dataSdk.init(dataHandler);
    if (!result.isOk) {
      console.error("Failed to initialize data SDK");
    }
  }
}

// Element SDK functions
async function onConfigChange(config) {
  const customFont = config.font_family || defaultConfig.font_family;
  const baseSize = config.font_size || defaultConfig.font_size;
  const baseFontStack = '-webkit-system, BlinkMacSystemFont, sans-serif';

  document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;
  document.body.style.backgroundColor = config.background_color || defaultConfig.background_color;
  document.body.style.color = config.text_color || defaultConfig.text_color;

  // Update all text content
  const siteTitle = document.getElementById('site-title');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const aboutTitle = document.getElementById('about-title');
  const quizTitle = document.getElementById('quiz-title');
  const libraryTitle = document.getElementById('library-title');
  const orderTitle = document.getElementById('order-title');
  const contactTitle = document.getElementById('contact-title');

  if (siteTitle) siteTitle.textContent = config.site_title || defaultConfig.site_title;
  if (heroTitle) heroTitle.textContent = config.hero_title || defaultConfig.hero_title;
  if (heroSubtitle) heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
  if (aboutTitle) aboutTitle.textContent = config.about_title || defaultConfig.about_title;
  if (quizTitle) quizTitle.textContent = config.quiz_title || defaultConfig.quiz_title;
  if (libraryTitle) libraryTitle.textContent = config.library_title || defaultConfig.library_title;
  if (orderTitle) orderTitle.textContent = config.order_title || defaultConfig.order_title;
  if (contactTitle) contactTitle.textContent = config.contact_title || defaultConfig.contact_title;

  // Update font sizes
  const logo = document.querySelector('.logo');
  if (logo) logo.style.fontSize = `${baseSize * 1.75}px`;
  
  if (heroTitle) heroTitle.style.fontSize = `${baseSize * 2.2}px`;
  if (heroSubtitle) heroSubtitle.style.fontSize = `${baseSize * 1.1}px`;
  
  document.querySelectorAll('.page-title').forEach(title => {
    title.style.fontSize = `${baseSize * 2.5}px`;
  });

  // Update colors
  if (siteTitle) siteTitle.style.color = config.surface_color || defaultConfig.surface_color;
}

function mapToCapabilities(config) {
  return {
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) => {
          config.background_color = value;
          window.elementSdk?.setConfig({ background_color: value });
        }
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (value) => {
          config.surface_color = value;
          window.elementSdk?.setConfig({ surface_color: value });
        }
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          config.text_color = value;
          window.elementSdk?.setConfig({ text_color: value });
        }
      },
      {
        get: () => config.primary_action_color || defaultConfig.primary_action_color,
        set: (value) => {
          config.primary_action_color = value;
          window.elementSdk?.setConfig({ primary_action_color: value });
        }
      },
      {
        get: () => config.secondary_action_color || defaultConfig.secondary_action_color,
        set: (value) => {
          config.secondary_action_color = value;
          window.elementSdk?.setConfig({ secondary_action_color: value });
        }
      }
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || defaultConfig.font_family,
      set: (value) => {
        config.font_family = value;
        window.elementSdk?.setConfig({ font_family: value });
      }
    },
    fontSizeable: {
      get: () => config.font_size || defaultConfig.font_size,
      set: (value) => {
        config.font_size = value;
        window.elementSdk?.setConfig({ font_size: value });
      }
    }
  };
}

function mapToEditPanelValues(config) {
  return new Map([
    ["site_title", config.site_title || defaultConfig.site_title],
    ["hero_title", config.hero_title || defaultConfig.hero_title],
    ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
    ["about_title", config.about_title || defaultConfig.about_title],
    ["quiz_title", config.quiz_title || defaultConfig.quiz_title],
    ["library_title", config.library_title || defaultConfig.library_title],
    ["order_title", config.order_title || defaultConfig.order_title],
    ["contact_title", config.contact_title || defaultConfig.contact_title]
  ]);
}

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities,
    mapToEditPanelValues
  });
}

// Enhanced Notification System with Stacking
function initNotificationSystem() {
  notificationContainer = document.createElement('div');
  notificationContainer.id = 'notification-container';
  notificationContainer.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 400px;
  `;
  document.body.appendChild(notificationContainer);
}

function showNotification(message, type = "success", duration = 5000) {
  if (!notificationContainer) {
    initNotificationSystem();
  }

  const notification = document.createElement('div');
  const notificationId = Date.now().toString();
  
  notification.className = `notification ${type}`;
  notification.setAttribute('data-id', notificationId);
  notification.style.cssText = `
    background: ${type === 'error' ? '#d15757' : type === 'warning' ? '#FFA500' : '#00B894'};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    cursor: pointer;
    transform: translateX(100%);
    opacity: 0;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    border-left: 4px solid ${type === 'error' ? '#b04545' : type === 'warning' ? '#e69500' : '#00a085'};
  `;

  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 0.5rem;">
      <span style="font-size: 1.2rem;">${type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅'}</span>
      <span style="flex: 1;">${message}</span>
    </div>
    <div style="position: absolute; bottom: 0; left: 0; height: 3px; background: rgba(255,255,255,0.5); width: 100%;">
      <div class="notification-timer" style="height: 100%; background: rgba(255,255,255,0.8); width: 100%; transition: width ${duration}ms linear;"></div>
    </div>
  `;

  // Add to container (new notifications go to the bottom)
  notificationContainer.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
    notification.style.opacity = '1';
  }, 10);

  // Start timer animation
  setTimeout(() => {
    const timer = notification.querySelector('.notification-timer');
    if (timer) {
      timer.style.width = '0%';
    }
  }, 50);

  // Auto remove after duration
  const removeTimeout = setTimeout(() => {
    removeNotification(notificationId);
  }, duration);

  // Click to dismiss
  notification.addEventListener('click', () => {
    clearTimeout(removeTimeout);
    removeNotification(notificationId);
  });

  return notificationId;
}

function removeNotification(id) {
  const notification = document.querySelector(`[data-id="${id}"]`);
  if (notification) {
    notification.style.transform = 'translateX(100%)';
    notification.style.opacity = '0';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }
}

// Enhanced Progress & Secrets Modal
function showProgressModal() {
  const modalContent = document.getElementById('modal-character-content');
  
  // Calculate completion percentages
  const characterProgress = Math.round((mysteryProgress.characters_investigated.length / 6) * 100);
  const bookProgress = Math.round((mysteryProgress.books_examined / 520) * 100);
  const clueProgress = Math.min(Math.round((mysteryProgress.clues_found / 26) * 100), 100);
  const secretProgress = Math.round((mysteryProgress.passwords_unlocked.length / 4) * 100);
  
  // Character progress with status
  const characterItems = Object.keys(characterData).map(charId => {
    const character = characterData[charId];
    const investigated = mysteryProgress.characters_investigated.includes(charId);
    return `<div class="progress-character ${investigated ? 'investigated' : ''}">
      <span class="character-emoji">${getCharacterEmoji(charId)}</span>
      <span class="character-name">${character.name}</span>
      <span class="progress-status">${investigated ? '✅ Investigated' : '🔍 Not Investigated'}</span>
    </div>`;
  }).join('');

  // Recent clues with timestamps
  const recentClues = mysteryProgress.evidence_collected.slice(-3).map(clue => {
    const bookNum = clue.replace('book_', '');
    return `<div class="recent-clue">
      <span class="clue-icon">🔍</span>
      <span class="clue-text">Found in Book #${bookNum}</span>
      <span class="clue-type">Case Evidence</span>
    </div>`;
  }).join('');

  modalContent.innerHTML = `
    <div class="progress-secrets-modal">
      <div class="modal-header">
        <h2>Detective Headquarters</h2>
        <p>Track your investigation progress and unlock secret evidence</p>
      </div>
      
      <div class="modal-tabs">
        <button class="tab-button active" onclick="switchTab('progress')">
          <span class="tab-icon">📊</span>
          Case Progress
        </button>
        <button class="tab-button" onclick="switchTab('secrets')">
          <span class="tab-icon">🔐</span>
          Secret Passwords
          ${mysteryProgress.passwords_unlocked.length > 0 ? 
            `<span class="tab-badge">${mysteryProgress.passwords_unlocked.length}</span>` : ''}
        </button>
        <button class="tab-button" onclick="switchTab('theories')">
          <span class="tab-icon">💭</span>
          Your Theories
          ${userTheories.length > 0 ? 
            `<span class="tab-badge">${userTheories.length}</span>` : ''}
        </button>
      </div>
      
      <div class="tab-content">
        <!-- Progress Tab -->
        <div id="tab-progress" class="tab-panel active">
          <div class="progress-overview">
            <h3>Investigation Overview</h3>
            <div class="progress-grid">
              <div class="progress-card">
                <div class="progress-icon">🔍</div>
                <div class="progress-info">
                  <span class="progress-count">${mysteryProgress.clues_found}/26</span>
                  <span class="progress-label">Clues Found</span>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${clueProgress}%"></div>
                  </div>
                </div>
              </div>
              
              <div class="progress-card">
                <div class="progress-icon">👥</div>
                <div class="progress-info">
                  <span class="progress-count">${mysteryProgress.characters_investigated.length}/6</span>
                  <span class="progress-label">Characters Investigated</span>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${characterProgress}%"></div>
                  </div>
                </div>
              </div>
              
              <div class="progress-card">
                <div class="progress-icon">📚</div>
                <div class="progress-info">
                  <span class="progress-count">${mysteryProgress.books_examined}/520</span>
                  <span class="progress-label">Books Examined</span>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${bookProgress}%"></div>
                  </div>
                </div>
              </div>
              
              <div class="progress-card">
                <div class="progress-icon">🔓</div>
                <div class="progress-info">
                  <span class="progress-count">${mysteryProgress.passwords_unlocked.length}/4</span>
                  <span class="progress-label">Secrets Unlocked</span>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${secretProgress}%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="progress-details">
            <div class="detail-section">
              <h4>Character Investigation Status</h4>
              <div class="character-progress-list">
                ${characterItems}
              </div>
            </div>
            
            <div class="detail-section">
              <h4>Recent Discoveries</h4>
              ${recentClues || '<p class="no-data">No clues found yet. Explore the library to find evidence!</p>'}
            </div>
            
            <div class="investigation-tips">
              <h4>Investigation Tips</h4>
              <ul>
                <li>🔍 Look for red books in the library - they contain case evidence</li>
                <li>👥 Click on character profiles to learn their secrets</li>
                <li>💭 Submit theories based on the evidence you find</li>
                <li>🔐 Use passwords from clues to unlock secret content</li>
              </ul>
            </div>
          </div>
        </div>
        
        <!-- Secrets Tab -->
        <div id="tab-secrets" class="tab-panel">
          <div class="secrets-header">
            <h3>Secret Evidence Vault</h3>
            <p>Enter passwords found in red books to unlock classified information</p>
          </div>
          
          <div class="password-section">
            <div class="password-input-container">
              <input 
                type="password" 
                id="modal-secret-password" 
                placeholder="Enter password from clues..." 
                onkeypress="if(event.key=='Enter') attemptModalUnlock()"
              />
              <button class="unlock-btn" onclick="attemptModalUnlock()">
                <span class="btn-icon">🔓</span>
                Unlock Secret
              </button>
            </div>
            <div id="modal-password-feedback" class="password-feedback"></div>
          </div>
          
          <div class="secrets-grid">
            <div class="secret-card ${mysteryProgress.passwords_unlocked.includes('unlocks_kaia_secrets') ? 'unlocked' : 'locked'}">
              <div class="secret-header">
                <span class="secret-status">${mysteryProgress.passwords_unlocked.includes('unlocks_kaia_secrets') ? '🔓' : '🔒'}</span>
                <h4>Kaia's Secret Notes</h4>
                <span class="secret-difficulty">🟢 Easy</span>
              </div>
              <p class="secret-description">Personal investigation notes and coded messages from Kaia's secret accounts</p>
              <div class="secret-hint">
                <strong>Password Location:</strong> Found in Book #20
              </div>
              ${mysteryProgress.passwords_unlocked.includes('unlocks_kaia_secrets') ? 
                '<div class="secret-content"><strong>Revealed:</strong> Kaia was tracking newspaper fund transfers and had evidence of embezzlement</div>' : ''}
            </div>
            
            <div class="secret-card ${mysteryProgress.passwords_unlocked.includes('unlocks_financial_records') ? 'unlocked' : 'locked'}">
              <div class="secret-header">
                <span class="secret-status">${mysteryProgress.passwords_unlocked.includes('unlocks_financial_records') ? '🔓' : '🔒'}</span>
                <h4>Financial Records</h4>
                <span class="secret-difficulty">🟡 Medium</span>
              </div>
              <p class="secret-description">Detailed bank statements and budget analysis showing financial discrepancies</p>
              <div class="secret-hint">
                <strong>Password Location:</strong> Found in Book #100
              </div>
              ${mysteryProgress.passwords_unlocked.includes('unlocks_financial_records') ? 
                '<div class="secret-content"><strong>Revealed:</strong> $15,000 missing from newspaper funds over 8 months</div>' : ''}
            </div>
            
            <div class="secret-card ${mysteryProgress.passwords_unlocked.includes('unlocks_akari_motives') ? 'unlocked' : 'locked'}">
              <div class="secret-header">
                <span class="secret-status">${mysteryProgress.passwords_unlocked.includes('unlocks_akari_motives') ? '🔓' : '🔒'}</span>
                <h4>Akari's True Motives</h4>
                <span class="secret-difficulty">🟠 Hard</span>
              </div>
              <p class="secret-description">The real reasons behind Akari's actions and hidden pressures</p>
              <div class="secret-hint">
                <strong>Password Location:</strong> Found in Book #260
              </div>
              ${mysteryProgress.passwords_unlocked.includes('unlocks_akari_motives') ? 
                '<div class="secret-content"><strong>Revealed:</strong> Akari was using funds for her grandmother\'s medical treatments</div>' : ''}
            </div>
            
            <div class="secret-card ${mysteryProgress.passwords_unlocked.includes('unlocks_final_clue') ? 'unlocked' : 'locked'}">
              <div class="secret-header">
                <span class="secret-status">${mysteryProgress.passwords_unlocked.includes('unlocks_final_clue') ? '🔓' : '🔒'}</span>
                <h4>The Red Ledger</h4>
                <span class="secret-difficulty">🔴 Expert</span>
              </div>
              <p class="secret-description">The final piece of evidence that reveals everything</p>
              <div class="secret-hint">
                <strong>Password Location:</strong> Found in Book #500
              </div>
              ${mysteryProgress.passwords_unlocked.includes('unlocks_final_clue') ? 
                '<div class="secret-content"><strong>Revealed:</strong> so... now you might have an idea regarding why Kaia really disappeared, kaia had left because she had found out abt akari s grandma & decided to leave becuz she had recieved a scholarship to her dream university but didnt tell anyone before leaving, because she and nico were secretly dating n they had broken up a week before she disappeared.</div>' : ''}
            </div>
          </div>
        </div>
        
        <!-- Theories Tab -->
        <div id="tab-theories" class="tab-panel">
          <div class="theories-header">
            <h3>Your Investigation Theories</h3>
            <p>Review and manage your submitted theories about Kaia's disappearance</p>
          </div>
          
          ${userTheories.length > 0 ? 
            `<div class="theories-stats">
              <div class="theory-stat">
                <span class="stat-number">${userTheories.length}</span>
                <span class="stat-label">Theories Submitted</span>
              </div>
              <div class="theory-stat">
                <span class="stat-number">${Math.round(userTheories.reduce((acc, theory) => acc + theory.confidence, 0) / userTheories.length)}</span>
                <span class="stat-label">Average Confidence</span>
              </div>
            </div>
            
            <div class="theories-list">
              ${userTheories.map(theory => `
                <div class="theory-card ${theory.status}">
                  <div class="theory-main">
                    <div class="theory-header">
                      <h4>${theory.title}</h4>
                      <div class="theory-meta">
                        <span class="suspect-badge">Suspect: ${getCharacterName(theory.suspect)}</span>
                        <span class="confidence-badge">Confidence: ${theory.confidence}/10</span>
                      </div>
                    </div>
                    
                    <div class="theory-content">
                      <div class="theory-section">
                        <h5>Supporting Evidence</h5>
                        <p>${theory.evidence}</p>
                      </div>
                      
                      <div class="theory-section">
                        <h5>Proposed Motive</h5>
                        <p>${theory.motive}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="theory-footer">
                    <div class="theory-status ${theory.status}">
                      <span class="status-icon">${theory.status === 'under_review' ? '🔍' : '✅'}</span>
                      ${theory.status === 'under_review' ? 'Under Review by Arya' : 'Reviewed - Great Work!'}
                    </div>
                    <div class="theory-date">
                      Submitted: ${new Date(theory.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>` :
            
            `<div class="no-theories">
              <div class="no-theories-icon">💭</div>
              <h4>No Theories Yet</h4>
              <p>You haven't submitted any theories about Kaia's disappearance. Be the first detective to crack the case!</p>
              <button class="cta-button large" onclick="showTheoryModal()">
                <span class="btn-icon">🔍</span>
                Submit Your First Theory
              </button>
            </div>`
          }
          
          ${userTheories.length > 0 ? `
            <div class="theories-actions">
              <button class="cta-button" onclick="showTheoryModal()">
                <span class="btn-icon">+</span>
                Submit New Theory
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('character-modal').classList.add('show');
}

// Enhanced tab switching with animation
function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.classList.remove('active');
  });
  event.currentTarget.classList.add('active');
  
  // Update tab panels with fade animation
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.style.opacity = '0';
    setTimeout(() => {
      panel.classList.remove('active');
      panel.style.opacity = '1';
    }, 150);
  });
  
  setTimeout(() => {
    document.getElementById(`tab-${tabName}`).classList.add('active');
  }, 150);
}

// Enhanced password attempt with better feedback
function attemptModalUnlock() {
  const passwordInput = document.getElementById('modal-secret-password');
  const feedback = document.getElementById('modal-password-feedback');
  const password = passwordInput.value.trim().toUpperCase();
  
  if (!password) {
    feedback.innerHTML = '<span class="feedback-warning">⚠️ Please enter a password</span>';
    return;
  }
  
  if (secretPasswords[password]) {
    feedback.innerHTML = '<span class="feedback-success">🎉 Secret unlocked! New evidence revealed.</span>';
    checkPassword(password, secretPasswords[password]);
    passwordInput.value = '';
    
    // Refresh the modal to show updated content
    setTimeout(() => {
      showProgressModal();
      switchTab('secrets');
    }, 1500);
  } else {
    feedback.innerHTML = '<span class="feedback-error">❌ Incorrect password. Check the red books for clues!</span>';
    passwordInput.style.borderColor = '#d15757';
    setTimeout(() => {
      passwordInput.style.borderColor = '';
    }, 2000);
  }
}

// Theory Submission System
function showTheoryModal() {
  const modalContent = document.getElementById('modal-character-content');
  modalContent.innerHTML = `
    <div class="theory-submission">
      <h3>Submit Your Theory</h3>
      <p>What do you think happened to Kaia? Share your theory and help solve the case!</p>
      
      <div class="theory-form">
        <div class="form-group">
          <label for="theory-title">Theory Title</label>
          <input type="text" id="theory-title" placeholder="e.g., The Embezzlement Theory" maxlength="60">
        </div>
        
        <div class="form-group">
          <label for="theory-suspect">Main Suspect</label>
          <select id="theory-suspect">
            <option value="">Choose a suspect...</option>
            <option value="akari">Akari Tanaka</option>
            <option value="theo">Theo Martin</option>
            <option value="rhea">Rhea Costas</option>
            <option value="nico">Nico Tanaka</option>
            <option value="amrita">Amrita Patel</option>
            <option value="other">Someone Else</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="theory-evidence">Supporting Evidence</label>
          <textarea id="theory-evidence" placeholder="What clues support your theory? (max 500 characters)" maxlength="500" rows="4"></textarea>
          <div class="char-count"><span id="evidence-chars">0</span>/500 characters</div>
        </div>
        
        <div class="form-group">
          <label for="theory-motive">Proposed Motive</label>
          <textarea id="theory-motive" placeholder="Why would they do it? (max 300 characters)" maxlength="300" rows="3"></textarea>
          <div class="char-count"><span id="motive-chars">0</span>/300 characters</div>
        </div>
        
        <div class="theory-confidence">
          <label>How confident are you in this theory?</label>
          <div class="confidence-slider">
            <input type="range" id="confidence-level" min="1" max="10" value="5">
            <div class="confidence-labels">
              <span>Just a guess</span>
              <span>Pretty sure</span>
              <span>Absolutely certain</span>
            </div>
            <div class="confidence-value">Confidence: <span id="confidence-display">5</span>/10</div>
          </div>
        </div>
        
        <div class="theory-actions">
          <button type="button" class="cta-button secondary" onclick="closeCharacterModal()">Cancel</button>
          <button type="button" class="cta-button" onclick="submitTheory()" id="submit-theory-btn">Submit Theory</button>
        </div>
      </div>
    </div>
  `;
  
  // Add character counters
  document.getElementById('theory-evidence').addEventListener('input', function() {
    document.getElementById('evidence-chars').textContent = this.value.length;
  });
  
  document.getElementById('theory-motive').addEventListener('input', function() {
    document.getElementById('motive-chars').textContent = this.value.length;
  });
  
  // Add confidence slider
  document.getElementById('confidence-level').addEventListener('input', function() {
    document.getElementById('confidence-display').textContent = this.value;
  });
  
  document.getElementById('character-modal').classList.add('show');
}

function submitTheory() {
  const title = document.getElementById('theory-title').value.trim();
  const suspect = document.getElementById('theory-suspect').value;
  const evidence = document.getElementById('theory-evidence').value.trim();
  const motive = document.getElementById('theory-motive').value.trim();
  const confidence = document.getElementById('confidence-level').value;
  
  // Validation
  if (!title) {
    showNotification("❌ Please give your theory a title", "error");
    return;
  }
  
  if (!suspect) {
    showNotification("❌ Please select a main suspect", "error");
    return;
  }
  
  if (!evidence) {
    showNotification("❌ Please provide some supporting evidence", "error");
    return;
  }
  
  if (!motive) {
    showNotification("❌ Please propose a motive", "error");
    return;
  }
  
  const theory = {
    id: Date.now().toString(),
    title,
    suspect,
    evidence,
    motive,
    confidence: parseInt(confidence),
    timestamp: new Date().toISOString(),
    status: "under_review"
  };
  
  // Save to localStorage
  userTheories.push(theory);
  localStorage.setItem('viberanceTheories', JSON.stringify(userTheories));
  
  // Track progress
  updateProgress('theory', suspect);
  
  // Show success message
  showNotification("✅ Theory submitted! Arya will review it soon.", "success");
  
  // Close modal
  closeCharacterModal();
  
  // Update theories display if on case page
  updateTheoriesDisplay();
}

function getCharacterName(suspectKey) {
  const names = {
    'akari': 'Akari Tanaka',
    'theo': 'Theo Martin', 
    'rhea': 'Rhea Costas',
    'nico': 'Nico Tanaka',
    'amrita': 'Amrita Patel',
    'other': 'Someone Else'
  };
  return names[suspectKey] || suspectKey;
}

function updateTheoriesDisplay() {
  const theoriesContainer = document.querySelector('.theories-grid');
  if (theoriesContainer && userTheories.length > 0) {
    const userTheoriesHTML = userTheories.map(theory => `
      <div class="theory-card user-theory">
        <h4>👤 ${theory.title}</h4>
        <p>${theory.evidence.substring(0, 120)}${theory.evidence.length > 120 ? '...' : ''}</p>
        <div class="theory-confidence">
          <span class="confidence-label">Your Confidence: ${theory.confidence}/10</span>
          <div class="confidence-bar">
            <div class="confidence-fill" style="width: ${theory.confidence * 10}%"></div>
          </div>
        </div>
      </div>
    `).join('');
    
    theoriesContainer.innerHTML += userTheoriesHTML;
  }
}

// Character modal functions
function showCharacterModal(characterId) {
  const character = characterData[characterId];
  const modalContent = document.getElementById('modal-character-content');
  
  const imageHTML = character.image ? 
    `<img src="${character.image}" alt="${character.name}" class="character-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
     <div class="character-img placeholder" style="display: none;">${getCharacterEmoji(characterId)}</div>` :
    `<div class="character-img placeholder">${getCharacterEmoji(characterId)}</div>`;
  
  modalContent.innerHTML = `
    <div class="character-${characterId}">
      ${imageHTML}
      <h3>${character.name}</h3>
      <p class="character-role">${character.role}</p>
      <p class="character-desc">${character.description}</p>
      
      <div class="character-details">
        <h4>Personality</h4>
        <p>${character.personality}</p>
        
        <h4>Background</h4>
        <p>${character.bio}</p>
        
        <h4>Known Clues</h4>
        <ul>
          ${character.clues.map(clue => `<li>${clue}</li>`).join('')}
        </ul>
        
        ${character.secret_clues ? `
          <div class="secret-section">
            <h4>🔒 Secret Intelligence</h4>
            <p><em>Unlocked through investigation:</em></p>
            <ul class="secret-clues">
              ${character.secret_clues.map(clue => `<li>${clue}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        
        ${character.hidden_motives ? `
          <div class="motive-section">
            <h4>🎭 Hidden Motives</h4>
            <p>${character.hidden_motives}</p>
          </div>
        ` : ''}
      </div>
      
      ${characterId === 'kaia' ? `
        <div class="case-note">
          <p>🔍 <strong>Current Theory:</strong> Kaia discovered financial irregularities in the school newspaper that Akari was involved in. She disappeared to protect herself after Akari found out she knew.</p>
        </div>
      ` : ''}
    </div>
  `;
  
  // Track character investigation
  updateProgress('character', characterId);
  
  document.getElementById('character-modal').classList.add('show');
}

function closeCharacterModal() {
  document.getElementById('character-modal').classList.remove('show');
}

// Helper function for character emojis
function getCharacterEmoji(characterId) {
  const emojis = {
    kaia: "👧",
    akari: "📰", 
    amrita: "🎨",
    theo: "🍪",
    rhea: "💎",
    nico: "😴"
  };
  return emojis[characterId] || "👤";
}

// Quiz functionality
function nextQuestion(currentQ, answer) {
  quizAnswers[`q${currentQ}`] = answer;
  
  document.getElementById(`q${currentQ}`).classList.remove('active');
  
  if (currentQ < 3) {
    document.getElementById(`q${currentQ + 1}`).classList.add('active');
  }
}

function showResult(finalAnswer) {
  quizAnswers.q3 = finalAnswer;
  
  document.getElementById('q3').classList.remove('active');
  
  const results = {
    empath: {
      title: "you're the empath ✨",
      description: "you feel everything deeply and your wallpaper should reflect that emotional richness. think soft gradients, meaningful quotes, and colors that hug your soul. you need something that feels like a warm embrace every time you look at it.",
      detective: "Amrita"
    },
    creator: {
      title: "you're the creator 🎨",
      description: "your mind is constantly buzzing with ideas and your wallpaper should be your creative playground. abstract patterns, inspiring textures, and colors that spark your imagination. you need something that feels like possibility.",
      detective: "Rhea"
    },
    explorer: {
      title: "you're the explorer 🌟",
      description: "you find magic in the mundane and your wallpaper should celebrate that wonder. think hidden details, nature elements, and colors that remind you there's always more to discover. you need something that feels like an adventure.",
      detective: "Theo"
    },
    dreamer: {
      title: "you're the dreamer 🌙",
      description: "you live between worlds and your wallpaper should honor that ethereal quality. cosmic elements, dreamy textures, and colors that feel like they're from another dimension. you need something that feels like a portal.",
      detective: "Nico"
    }
  };
  
  const result = results[finalAnswer];
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-description').innerHTML = `
    ${result.description}
    <br><br>
    <strong>Detective Match:</strong> You're most like ${result.detective}! 
    ${result.detective === 'Amrita' ? 'Your emotional intuition could help find Kaia!' : 
      result.detective === 'Rhea' ? 'Your analytical mind might spot clues others miss!' :
      result.detective === 'Theo' ? 'Your attention to small details could be crucial!' :
      'Your quiet observation skills might reveal hidden truths!'}
  `;
  document.getElementById('quiz-result').classList.add('show');
}

// Library functionality - 520 books
function generateBooks() {
  const bookshelf = document.getElementById('bookshelf');
  if (!bookshelf || bookshelf.children.length > 0) return;

  const bookTitles = [
    "the art of noticing small things", "how colors speak without words", "midnight thoughts that won't sleep", 
    "ocean dreams in a jar", "starlight conversations", "forest secrets whispered", "cosmic patterns in chaos",
    "paper hearts and real feelings", "velvet sky at 3am", "golden hour confessions", "silver lining playbook",
    "purple haze memories", "crimson truth serum", "azure daydreams", "emerald hourglass", "amber waves of grain",
    // ... (all 520 book titles would go here)
    "carrying responsibility having"
  ];

  const quotes = [
    // ... (all 520 quotes would go here)
    "we're all just broken pieces of a picture that used to be whole, trying to figure out how to fit together when one of our most important pieces is gone"
  ];
  
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#F4D03F', '#A9DFBF',
    '#D7BDE2', '#AED6F1', '#FCF3CF', '#D5F4E6', '#FADBD8', '#D6EAF8', '#FEF9E7', '#EAFAF1',
    '#6C5CE7', '#A29BFE', '#FD79A8', '#FDCB6E', '#6C5CE7', '#00B894', '#00CEC9', '#E17055'
  ];
  
  // Generate 520 books
  for (let i = 0; i < 520; i++) {
    const book = document.createElement('div');
    book.className = 'book';
    
    // Show book numbers on spines
    const bookNumber = i + 1;
    
    // Make every 20th book a red mystery book (26 mystery books total)
    if (i % 20 === 0) {
      book.style.backgroundColor = '#d15757';
      book.style.boxShadow = '0 0 10px rgba(209, 87, 87, 0.5)';
      book.textContent = `#${bookNumber}`;
      book.title = "Case File";
      book.onclick = () => openBook("Case File", getMysteryClue(i), true, bookNumber);
    } else {
      book.style.backgroundColor = colors[i % colors.length];
      const title = bookTitles[i % bookTitles.length];
      const quote = quotes[i % quotes.length];
      book.textContent = `#${bookNumber}`;
      book.title = title;
      book.onclick = () => openBook(title, quote, false, bookNumber);
    }
    
    bookshelf.appendChild(book);
  }
}

// Enhanced mystery clues with more variety
function getMysteryClue(bookIndex) {
  const clues = [
    "🔍 CASE EVIDENCE: Kaia's notebook - 'Newspaper funds missing $2,500. Akari's signature on all withdrawal forms. Confronted her yesterday. She threatened me.'",
    // ... (all 26 mystery clues would go here)
    "🔐 ENCRYPTED MESSAGE: Found on Kaia's backup drive: 'If you're reading this, I didn't make it. Look for the red ledger. She can't hide everything.'"
  ];
  
  return clues[Math.floor(bookIndex / 20) % clues.length];
}

function openBook(title, content, isSpecial, bookNumber) {
  document.getElementById('modal-book-title').textContent = `#${bookNumber} - ${title}`;
  
  // Track book examination
  updateProgress('book', bookNumber);
  
  if (isSpecial && title === "Case File") {
    // Track clue finding
    updateProgress('clue', `book_${bookNumber}`);
    
    document.getElementById('modal-book-content').innerHTML = `
      <div class="mystery-clue">
        <p style="color: #d15757; font-weight: bold;">🔍 CASE EVIDENCE 🔍</p>
        <p>${content}</p>
        <p><em>This clue might help solve Kaia's disappearance. Look for more red books!</em></p>
        <div class="clue-actions">
          <button onclick="saveClueToBoard('${content.replace(/'/g, "\\'")}')">Save to Evidence Board</button>
          <button onclick="shareClueWithFriends('${content.replace(/'/g, "\\'")}')">Share with Friends</button>
        </div>
      </div>
    `;
  } else {
    document.getElementById('modal-book-content').innerHTML = `
      <div class="book-content">
        <p class="book-quote">"${content}"</p>
        <p class="book-meta">~ found in library book #${bookNumber}</p>
        ${content.includes('kaia') || content.includes('akari') || content.includes('theo') || content.includes('amrita') || content.includes('rhea') || content.includes('nico') ? 
          '<div class="character-mention">💡 This book mentions one of the key characters!</div>' : ''}
      </div>
    `;
  }
  
  document.getElementById('book-modal').classList.add('show');
}

function closeBookModal() {
  document.getElementById('book-modal').classList.remove('show');
}

// Order form submission with Formspree
function initializeOrderForm() {
  const orderForm = document.getElementById('order-form');
  if (!orderForm) return;

  // Update form action to use Formspree
  orderForm.action = 'https://formspree.io/f/myzbrzkg';
  orderForm.method = 'POST';

  // Add case notes field if it doesn't exist
  if (!document.getElementById('case-notes')) {
    const messageGroup = orderForm.querySelector('.form-group:last-child');
    const caseNotesGroup = document.createElement('div');
    caseNotesGroup.className = 'form-group';
    caseNotesGroup.innerHTML = `
      <label for="case-notes">case notes (optional)</label>
      <textarea id="case-notes" name="case_notes" rows="3" placeholder="Any thoughts on Kaia's disappearance? Theories? Observations?"></textarea>
    `;
    orderForm.insertBefore(caseNotesGroup, messageGroup.nextSibling);
  }

  orderForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submit-btn');
    const submitText = document.getElementById('submit-text');
    const submitLoading = document.getElementById('submit-loading');
    
    // Show loading state
    submitBtn.disabled = true;
    submitText.style.display = 'none';
    submitLoading.style.display = 'inline-block';
    
    try {
      const formData = new FormData(this);
      
      // Send to Formspree
      const response = await fetch(this.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        submitText.textContent = 'Order submitted! 🎉';
        submitText.style.color = '#00B894';
        this.reset();
        showNotification("✅ Order submitted successfully! I'll get back to you soon.");
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      submitText.textContent = 'Something went wrong. Try again?';
      submitText.style.color = '#d15757';
      showNotification("❌ Failed to submit order. Please try again.", "error");
    }
    
    // Reset button state
    setTimeout(() => {
      submitBtn.disabled = false;
      submitText.style.display = 'inline';
      submitLoading.style.display = 'none';
      submitText.textContent = 'start my custom wallpaper';
      submitText.style.color = '#2d3748';
    }, 3000);
  });
}

// Progress Tracking System
function updateProgress(type, item) {
  switch(type) {
    case 'clue':
      mysteryProgress.clues_found++;
      if (!mysteryProgress.evidence_collected.includes(item)) {
        mysteryProgress.evidence_collected.push(item);
      }
      break;
    case 'character':
      if (!mysteryProgress.characters_investigated.includes(item)) {
        mysteryProgress.characters_investigated.push(item);
      }
      break;
    case 'theory':
      if (!mysteryProgress.theories_explored.includes(item)) {
        mysteryProgress.theories_explored.push(item);
      }
      break;
    case 'password':
      if (!mysteryProgress.passwords_unlocked.includes(item)) {
        mysteryProgress.passwords_unlocked.push(item);
      }
      break;
    case 'book':
      mysteryProgress.books_examined++;
      break;
  }
  updateProgressDisplay();
  saveProgress();
}

function updateProgressDisplay() {
  const tracker = document.getElementById('progress-tracker');
  if (tracker) {
    tracker.innerHTML = `
      <h4>Case Progress</h4>
      <div class="progress-item ${mysteryProgress.clues_found > 0 ? 'completed' : ''}">Found ${mysteryProgress.clues_found} Clues</div>
      <div class="progress-item ${mysteryProgress.characters_investigated.length > 0 ? 'completed' : ''}">Investigated ${mysteryProgress.characters_investigated.length}/6 Characters</div>
      <div class="progress-item ${mysteryProgress.books_examined > 0 ? 'completed' : ''}">Examined ${mysteryProgress.books_examined}/520 Books</div>
      <div class="progress-item ${mysteryProgress.passwords_unlocked.length > 0 ? 'completed' : ''}">Unlocked ${mysteryProgress.passwords_unlocked.length} Secrets</div>
    `;
  }
}

function saveProgress() {
  localStorage.setItem('viberanceMysteryProgress', JSON.stringify(mysteryProgress));
}

function loadProgress() {
  const saved = localStorage.getItem('viberanceMysteryProgress');
  if (saved) {
    mysteryProgress = { ...mysteryProgress, ...JSON.parse(saved) };
  }
}

// Password System
function checkPassword(password, section) {
  if (secretPasswords[password] === section) {
    unlockSecretContent(section);
    updateProgress('password', section);
    return true;
  }
  return false;
}

function unlockSecretContent(section) {
  switch(section) {
    case "unlocks_kaia_secrets":
      showNotification("🔓 Unlocked Kaia's secret investigation notes!", "success");
      break;
    case "unlocks_financial_records":
      showNotification("🔓 Unlocked detailed financial evidence!", "success");
      break;
    case "unlocks_akari_motives":
      showNotification("🔓 Unlocked Akari's true motives!", "success");
      break;
    case "unlocks_final_clue":
      showNotification("🔓 Unlocked the final clue about the red ledger!", "success");
      break;
  }
}
// Interactive Features Implementation
// 1. Konami Code
// 2. Interactive Cursor
function initInteractiveCursor() {
  const cursor = document.createElement('div');
  cursor.id = 'interactive-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: rgba(169, 209, 233, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 10000;
    mix-blend-mode: difference;
    transition: transform 0.1s ease;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Create trail effect
    const trail = document.createElement('div');
    trail.style.cssText = `
      position: fixed;
      width: 6px;
      height: 6px;
      background: rgba(209, 87, 87, 0.3);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
    `;
    document.body.appendChild(trail);
    
    cursorTrail.push(trail);
    if (cursorTrail.length > 10) {
      const oldTrail = cursorTrail.shift();
      if (oldTrail && oldTrail.parentNode) {
        oldTrail.parentNode.removeChild(oldTrail);
      }
    }
    
    setTimeout(() => {
      if (trail.parentNode) {
        trail.parentNode.removeChild(trail);
      }
    }, 1000);
  });

  document.addEventListener('click', () => {
    cursor.style.transform = 'scale(0.5)';
    setTimeout(() => {
      cursor.style.transform = 'scale(1)';
    }, 100);
  });
}

// 3. Drag-and-Drop Surprise
function initDragAndDrop() {
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.draggable = true;
    
    logo.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', 'logo');
      logo.style.opacity = '0.5';
    });
    
    logo.addEventListener('dragend', () => {
      logo.style.opacity = '1';
    });
    
    document.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    
    document.addEventListener('drop', (e) => {
      e.preventDefault();
      const data = e.dataTransfer.getData('text/plain');
      if (data === 'logo') {
        dragCounter++;
        if (dragCounter === 3) {
          showNotification("🎉 You found the drag secret! Here's a virtual cookie 🍪", "success");
          dragCounter = 0;
        } else {
          showNotification(`Hey, put me back! ${3 - dragCounter} more drags for a surprise!`);
        }
      }
    });
  }
}

// 5. Personalized Welcome Message
function showPersonalizedWelcome() {
  const hour = new Date().getHours();
  let greeting;
  
  if (hour < 12) greeting = "good morning";
  else if (hour < 18) greeting = "good afternoon";
  else greeting = "good evening, go to sleep";
  
  // Try to get user's name from localStorage
  const userName = localStorage.getItem('viberanceUserName');
  const lastVisit = localStorage.getItem('viberanceLastVisit');
  const today = new Date().toDateString();
  
  if (!userName) {
    // First visit - ask for name
    setTimeout(() => {
      const name = prompt(`${greeting}! wutt's ur name?`);
      if (name) {
        localStorage.setItem('viberanceUserName', name);
        localStorage.setItem('viberanceLastVisit', today);
        showNotification(`welcome to Viberance, ${name}! you have been promoted from human to a duck~`, "success", 4000);
      }
    }, 2000);
  } else {
    // Returning visitor
    const isNewDay = lastVisit !== today;
    localStorage.setItem('viberanceLastVisit', today);
    
    const welcomeMessages = [
      ` ${greeting}, ${userName}! ${isNewDay ? 'great to see you back!' : '*yawns*'}`,
      `hiiiiiii ${userName}! ${isNewDay ? '*whispers* i know u r a potato...' : 'back for more?'}`,
      ` hey ${userName}! ${isNewDay ? 'r u hungry or did u already eat?' : 'have u found any clues yet?'}`,
      ` ${greeting} ${userName}! ${isNewDay ? 'NeVeR gOnNa GiVe YoU uP~' : 'STOP SUBMITTING THEORIES!!! I NEED SLEEP!'}`,
    ];
    
    const randomMessage = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
    
    // Show welcome message after a short delay
    setTimeout(() => {
      showNotification(randomMessage, "success", 4000);
    }, 1000);
  }
}

// Hidden clue functionality
let interactions = 0;
const clueMessages = [
  "psst... you've discovered a hidden clue! 🔍",
  "my favorite color is midnight blue",
  "my secret petname is ari",
  "tbh if y'all don't love this site, i'm gonna lose a brain cell",
  "the library has special red books 📚",
  "i wantd to put a small strawberry bush in the corner but that might be too much",
  "did u know, ur a potato? 🥔",
  "fun fact: i'm a duck in disguise 🦆",
  "i think konami code is a cool easter egg ",
  "lowk whenever i watch a detective show, i wanna solve the mystery before the end",
  "i once tried to learn morse code just for fun",
  "i believe everyone has a bit of detective in them 🕵️‍♂️",
  "sometimes i imagine what it would be like to live in a mystery novel",
  "i'm actually a one piece fan... shh don't tell anyone",
  "i think the key to a good mystery is the little details",
  "i'm secretly hoping someone finds all the easter eggs here",
  "i think everyone should try solving a mystery at least once in their life",
  "potatoes are goated",
  "-.-- --- ..- / .- .-. . / -. --- .-- / .- / -.. ..- -.-. -.-",
  "if you read this, you're awesome! 🌟"
];

function revealClue() {
  interactions++;
  const hiddenClue = document.getElementById('hidden-clue');
  if (interactions > 20 && hiddenClue) {
    hiddenClue.classList.add('revealed');
  }
}

function initializeHiddenClue() {
  const hiddenClue = document.getElementById('hidden-clue');
  if (!hiddenClue) return;

  hiddenClue.addEventListener('click', () => {
    const randomMessage = clueMessages[Math.floor(Math.random() * clueMessages.length)];
    hiddenClue.textContent = randomMessage;
  });
}

// Set active navigation based on current page
function setActiveNavigation() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Load theories from localStorage
function loadTheories() {
  const saved = localStorage.getItem('viberanceTheories');
  if (saved) {
    userTheories = JSON.parse(saved);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initDataSdk();
  setActiveNavigation();
  generateBooks();
  initializeOrderForm();
  initializeHiddenClue();
  loadProgress();
  loadTheories();
  
  // Initialize interactive features
  initKonamiCode();
  initInteractiveCursor();
  initDragAndDrop();
  showPersonalizedWelcome();

  // Add event listeners for hidden clue
  document.addEventListener('mousemove', revealClue);
  document.addEventListener('click', revealClue);
  document.addEventListener('scroll', revealClue);

  // Close modals when clicking outside
  const bookModal = document.getElementById('book-modal');
  if (bookModal) {
    bookModal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeBookModal();
      }
    });
  }

  const characterModal = document.getElementById('character-modal');
  if (characterModal) {
    characterModal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeCharacterModal();
      }
    });
  }
});

// Initialize progress tracker
function initProgressTracker() {
  const progressHTML = `
    <div class="progress-tracker" id="progress-tracker">
      <h4>Case Progress</h4>
      <div class="progress-item">Found 0 Clues</div>
      <div class="progress-item">Investigated 0/6 Characters</div>
      <div class="progress-item">Examined 0/520 Books</div>
      <div class="progress-item">Unlocked 0 Secrets</div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', progressHTML);
  updateProgressDisplay();
}

// Add CSS for new interactive features
const interactiveStyles = `
  @keyframes dance {
    0%, 100% { transform: rotate(0deg) scale(1); }
    25% { transform: rotate(-5deg) scale(1.1); }
    50% { transform: rotate(5deg) scale(1.2); }
    75% { transform: rotate(-5deg) scale(1.1); }
  }
  
  .notification {
    animation: slideInRight 0.3s ease;
  }
  
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = interactiveStyles;
document.head.appendChild(styleSheet);

// Quiz functionality
function nextQuestion(currentQ, answer) {
  quizAnswers[`q${currentQ}`] = answer;
  
  document.getElementById(`q${currentQ}`).classList.remove('active');
  
  if (currentQ < 10) {
    document.getElementById(`q${currentQ + 1}`).classList.add('active');
  }
}

function showResult(finalAnswer) {
  quizAnswers.q10 = finalAnswer;
  
  document.getElementById('q10').classList.remove('active');
  
  const results = {
    empath: {
      title: "you're the empath ✨",
      description: "you feel everything deeply and your wallpaper should reflect that emotional richness. think soft gradients, meaningful quotes, and colors that hug your soul. you need something that feels like a warm embrace every time you look at it.",
      detective: "Amrita"
    },
    creator: {
      title: "you're the creator 🎨",
      description: "your mind is constantly buzzing with ideas and your wallpaper should be your creative playground. abstract patterns, inspiring textures, and colors that spark your imagination. you need something that feels like possibility.",
      detective: "Rhea"
    },
    explorer: {
      title: "you're the explorer 🌟",
      description: "you find magic in the mundane and your wallpaper should celebrate that wonder. think hidden details, nature elements, and colors that remind you there's always more to discover. you need something that feels like an adventure.",
      detective: "Theo"
    },
    dreamer: {
      title: "you're the dreamer 🌙",
      description: "you live between worlds and your wallpaper should honor that ethereal quality. cosmic elements, dreamy textures, and colors that feel like they're from another dimension. you need something that feels like a portal.",
      detective: "Nico"
    }
  };
  
  const result = results[finalAnswer];
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-description').innerHTML = `
    ${result.description}
    <br><br>
    <strong>Detective Match:</strong> You're most like ${result.detective}! 
    ${result.detective === 'Amrita' ? 'Your emotional intuition could help find Kaia!' : 
      result.detective === 'Rhea' ? 'Your analytical mind might spot clues others miss!' :
      result.detective === 'Theo' ? 'Your attention to small details could be crucial!' :
      'Your quiet observation skills might reveal hidden truths!'}
  `;
  document.getElementById('quiz-result').classList.add('show');
}

// Add this to your existing script.js file to enhance modal functionality

// Enhanced modal close functionality
function closeCharacterModal() {
  const modal = document.getElementById('character-modal');
  modal.style.animation = 'fadeOut 0.3s ease';
  setTimeout(() => {
    modal.classList.remove('show');
    modal.style.animation = '';
  }, 250);
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeCharacterModal();
    closeBookModal();
  }
});

// Prevent modal content click from closing modal
document.addEventListener('click', function(e) {
  const modalContent = document.querySelector('.modal-content');
  if (e.target === modalContent) {
    e.stopPropagation();
  }
});