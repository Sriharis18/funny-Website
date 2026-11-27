/**
 * ==============================================================================
 * CRAZY CREATORS – The World of Legendary Friends!
 * Pure Vanilla JavaScript (No frameworks, 100% standalone)
 * ==============================================================================
 */

// -----------------------------------------------------------------------------
// 1. DATA: THE LEGENDARY COLLEGE FRIENDS
// -----------------------------------------------------------------------------
const BASE_FRIENDS_DATA = [
  // 1. First Legend: Late Coming Minister (Replaced to #1 Position)
  {
    id: 1,
    nickname: "Late Coming Minister ⏰",
    title: "Minister of 11th Hour Entries",
    image: "images/Late Coming Minister.jpeg",
    sound: "sounds/run-vine-sound-effect.mp3",
    theme: "theme-late",
    animation: "anim-slide",
    quote: '"I am never late. The professor just arrived 45 minutes too early."',
    description: "Lives literally 2 minutes away from college, but always enters the classroom right as attendance ends. Has 500 pre-written excuses ready at all times!",
    stats: [
      { name: "Punctuality", val: "0%", color: "#ff4757" },
      { name: "Excuse IQ", val: "100%", color: "#ffa502" },
      { name: "Door Sneak Skill", val: "95%", color: "#a55eea" }
    ],
    props: [
      { text: "⏰ LATE!", class: "prop-top-right" },
      { text: "🏃‍♂️💨", class: "prop-top-left" },
      { text: "🚪", class: "prop-bottom-left" },
      { text: "⌛", class: "prop-bottom-right" }
    ]
  },
  // 2. Legend: Professional Sleeper
  {
    id: 2,
    nickname: "Professional Sleeper 😴",
    title: "Chief Napping Officer",
    image: "images/Professional Sleeper.jpeg",
    sound: "sounds/faaah.mp3",
    theme: "theme-sleeper",
    animation: "anim-zoom",
    quote: '"I\'m not lazy, I\'m just in energy-saving mode."',
    description: "Can sleep anywhere, anytime, through earthquakes and 15 missed alarms. Special superpower: Taking a 14-hour 'quick nap' right the night before semester finals!",
    stats: [
      { name: "Sleep Duration", val: "99%", color: "#00d2d3" },
      { name: "Alarm Immunity", val: "100%", color: "#ff4757" },
      { name: "Morning Energy", val: "3%", color: "#ffa502" }
    ],
    props: [
      { text: "💤 ZZZ", class: "prop-top-right" },
      { text: "🛏️", class: "prop-bottom-left" },
      { text: "🌙", class: "prop-top-left" },
      { text: "😴", class: "prop-bottom-right" }
    ]
  },
  // 3. Legend: Non-Stop Laughing Machine
  {
    id: 3,
    nickname: "Non-Stop Laughing Machine 😂",
    title: "Wheeze & ROFL Specialist",
    image: "images/Non Stop Laughing Machine.png",
    sound: "sounds/laughing-dog-meme.mp3",
    theme: "theme-laugh",
    animation: "anim-bounce",
    quote: '"I don\'t need a reason to laugh. Just looking at your face is enough!"',
    description: "Starts laughing before the joke is even finished. Laughs at their own jokes 10 minutes later. Silent wheezing mode triggers at the most inappropriate serious moments!",
    stats: [
      { name: "Laughter Volume", val: "100%", color: "#ff9ff3" },
      { name: "Joke Comprehension", val: "15%", color: "#ffa502" },
      { name: "Silent Wheeze", val: "98%", color: "#2ed573" }
    ],
    props: [
      { text: "🤣 ROFL", class: "prop-top-right" },
      { text: "😂", class: "prop-top-left" },
      { text: "💀", class: "prop-bottom-left" },
      { text: "✨", class: "prop-bottom-right" }
    ]
  },
  // 4. Legend: Confusion Master
  {
    id: 4,
    nickname: "Confusion Master 🤔",
    title: "Certified 404 Buffering Unit",
    image: "images/Confusion Master.png",
    sound: "sounds/are-baap-re-yaad-aya.mp3",
    theme: "theme-confusion",
    animation: "anim-flip",
    quote: '"Wait... what were we talking about again?"',
    description: "Enters a room and instantly forgets why. Asks 'Wait, what?' at least 50 times an hour. Brain is permanently running on 404 Not Found error with 999ms ping!",
    stats: [
      { name: "Confusion Level", val: "100%", color: "#a55eea" },
      { name: "Memory Span", val: "3 sec", color: "#ff4757" },
      { name: "Existential Crisis", val: "92%", color: "#00d2d3" }
    ],
    props: [
      { text: "❓❓❓", class: "prop-top-right" },
      { text: "🤯", class: "prop-top-left" },
      { text: "🌀", class: "prop-bottom-left" },
      { text: "🧐", class: "prop-bottom-right" }
    ]
  },
  // 5. Legend: Google Without Internet
  {
    id: 5,
    nickname: "Google Without Internet 🔍",
    title: "Rumor Mill Encyclopedia",
    image: "images/Google Without Internet.png",
    sound: "sounds/no-no-wait-wait.mp3",
    theme: "theme-google",
    animation: "anim-slide",
    quote: '"I don\'t know the answer, but let me argue with 100% confidence."',
    description: "Knows every piece of college gossip from 2018 to present, but has 0% clue what subject tomorrow's exam is. Instant answers, 100% confidently made up!",
    stats: [
      { name: "Confidence", val: "100%", color: "#2ed573" },
      { name: "Factual Accuracy", val: "4%", color: "#ff4757" },
      { name: "Gossip Database", val: "999%", color: "#ffa502" }
    ],
    props: [
      { text: "🔍", class: "prop-top-right" },
      { text: "📶 0%", class: "prop-top-left" },
      { text: "🧠", class: "prop-bottom-left" },
      { text: "🕵️", class: "prop-bottom-right" }
    ]
  },
  // 6. Legend: The Roast Master
  {
    id: 6,
    nickname: "The Roast Master 🔥",
    title: "Supreme Savage King",
    image: "images/The Roast Master.png",
    sound: "sounds/emotional-damage-meme.mp3",
    theme: "theme-roast",
    animation: "anim-rotate",
    quote: '"I would agree with you, but then we\'d both be wrong."',
    description: "Zero filter, 100% savagery. Can dismantle your entire self-esteem in a single sentence. One roast from them and you will need 3 business days to mentally recover!",
    stats: [
      { name: "Savage Level", val: "100%", color: "#ff4757" },
      { name: "Mercy Shown", val: "0%", color: "#57606f" },
      { name: "Emotional Damage", val: "9999%", color: "#ffa502" }
    ],
    props: [
      { text: "👑 KING", class: "prop-top-right" },
      { text: "🔥", class: "prop-top-left" },
      { text: "🌶️", class: "prop-bottom-left" },
      { text: "💥", class: "prop-bottom-right" }
    ]
  },
  // 7. Legend: Gaming Addict
  {
    id: 7,
    nickname: "Gaming Addict 🎮",
    title: "24/7 Keyboard Warrior",
    image: "images/Gaming Addict.png",
    sound: "sounds/aura-of-letter-t.mp3",
    theme: "theme-gaming",
    animation: "anim-bounce",
    quote: '"Just one more match and I swear I\'ll open the textbook!"',
    description: "Can play games for 36 hours straight without blinking, but falls into a coma 2 minutes into any lecture. Ping: 9ms, Academic Attendance: 404!",
    stats: [
      { name: "Gaming Hours", val: "99%", color: "#00f2fe" },
      { name: "Study Focus", val: "2%", color: "#ff4757" },
      { name: "RGB Power", val: "100%", color: "#2ed573" }
    ],
    props: [
      { text: "🎮 9999+ FPS", class: "prop-top-right" },
      { text: "⚡", class: "prop-top-left" },
      { text: "🕹️", class: "prop-bottom-left" },
      { text: "🎧", class: "prop-bottom-right" }
    ]
  },
  // 8. Legend: Angry Volcano
  {
    id: 8,
    nickname: "Angry Volcano 🌋",
    title: "High Pressure Rage Emitter",
    image: "images/Angry volcano.png",
    sound: "sounds/depression-indian.mp3",
    theme: "theme-volcano",
    animation: "anim-rotate",
    quote: '"Don\'t talk to me, don\'t look at me, and do NOT touch my food."',
    description: "Goes from 0 to 100 in 0.2 seconds flat. Heart rate spikes whenever someone takes one French fry without asking. Caution: Highly explosive temperament!",
    stats: [
      { name: "Anger Meter", val: "999%", color: "#ff4757" },
      { name: "Chill Factor", val: "1%", color: "#57606f" },
      { name: "Volcanic Eruption", val: "100%", color: "#ffa502" }
    ],
    props: [
      { text: "🌋 BOOM!", class: "prop-top-right" },
      { text: "🤬", class: "prop-top-left" },
      { text: "💥", class: "prop-bottom-left" },
      { text: "🔥", class: "prop-bottom-right" }
    ]
  },
  // 9. Legend: Comedy of HOD
  {
    id: 9,
    nickname: "Comedy of HOD 🎭",
    title: "Faculty Impression Maestro",
    image: "images/Comedy of HOD.jpeg",
    sound: "sounds/tudun-tadau_BJviW12.mp3",
    theme: "theme-hod",
    animation: "anim-zoom",
    quote: '"If the HOD ever finds out about my mimicry, I am expelled for life!"',
    description: "Can mimic every professor, the HOD, and the campus canteen uncle with 100% accuracy. The official entertainer of every boring back-bench lecture!",
    stats: [
      { name: "Mimicry Skill", val: "100%", color: "#ff9ff3" },
      { name: "Fear of Dean", val: "0%", color: "#2ed573" },
      { name: "Back-bench Laughs", val: "99%", color: "#ffa502" }
    ],
    props: [
      { text: "🎭 MIMIC", class: "prop-top-right" },
      { text: "🎤", class: "prop-top-left" },
      { text: "🤣", class: "prop-bottom-left" },
      { text: "⭐", class: "prop-bottom-right" }
    ]
  },
  // 10. Legend: Natkhat Multi Tasker
  {
    id: 10,
    nickname: "Natkhat Multi Tasker 🤹",
    title: "Supreme Chaos Hustler",
    image: "images/Natkhat Multi Tasker.jpeg",
    sound: "sounds/amanul.mp3",
    theme: "theme-natkhat",
    animation: "anim-flip",
    quote: '"I can do five things at once, and mess up every single one of them!"',
    description: "Browsing reels, gossiping, eating snacks, and pretending to take lecture notes simultaneously. Energy levels never drop below 200%!",
    stats: [
      { name: "Hyperactivity", val: "100%", color: "#00d2d3" },
      { name: "Attention Span", val: "4 sec", color: "#ff4757" },
      { name: "Mischief Level", val: "999%", color: "#ffa502" }
    ],
    props: [
      { text: "🤹 NATKHAT", class: "prop-top-right" },
      { text: "⚡", class: "prop-top-left" },
      { text: "🤪", class: "prop-bottom-left" },
      { text: "🍬", class: "prop-bottom-right" }
    ]
  },
  // 11. Legend: Laughing Volcano
  {
    id: 11,
    nickname: "Laughing Volcano 🌋😂",
    title: "Teapot Wheeze Specialist",
    image: "images/Laughing Volcano.jpeg",
    sound: "sounds/tmpauxfo4ff.mp3",
    theme: "theme-laughing-volcano",
    animation: "anim-bounce",
    quote: '"Once my laughter erupts, the whole college building starts shaking!"',
    description: "Laughs so hard they run out of oxygen and start making whistling kettle noises while aggressively slapping the table and their best friend\'s shoulder!",
    stats: [
      { name: "Wheeze Decibels", val: "100%", color: "#ff9ff3" },
      { name: "Shoulder Slaps", val: "50/min", color: "#ffa502" },
      { name: "Tears of Joy", val: "99%", color: "#2ed573" }
    ],
    props: [
      { text: "🌋😂 WHEEZE", class: "prop-top-right" },
      { text: "💀", class: "prop-top-left" },
      { text: "🤣", class: "prop-bottom-left" },
      { text: "🌊", class: "prop-bottom-right" }
    ]
  }
];

// Load User-Added Friends from LocalStorage
let userAddedLegends = [];
try {
  const savedLegends = localStorage.getItem('crazy_creators_added_friends');
  if (savedLegends) {
    userAddedLegends = JSON.parse(savedLegends);
  }
} catch (e) {
  console.warn("Storage not available for added friends");
}

let ALL_FRIENDS_DATA = [...BASE_FRIENDS_DATA, ...userAddedLegends];
let isShowingAllSquad = true;
let currentFriendsList = ALL_FRIENDS_DATA;

function rebuildFriendsData() {
  ALL_FRIENDS_DATA = [...BASE_FRIENDS_DATA, ...userAddedLegends];
  currentFriendsList = isShowingAllSquad ? ALL_FRIENDS_DATA : ALL_FRIENDS_DATA.slice(0, 5);
}

// -----------------------------------------------------------------------------
// 2. STATE MANAGEMENT
// -----------------------------------------------------------------------------
let currentIndex = 0;
let remainingTimeMs = 6000;
const DURATION_MS = 6000;
let timerInterval = null;
let isPaused = false;
let isSoundEnabled = true;
let boxOpened = false;

// Custom uploaded photos cache in localStorage
let customPhotos = {};
try {
  const saved = localStorage.getItem('crazy_creators_photos');
  if (saved) customPhotos = JSON.parse(saved);
} catch (e) {
  console.warn("Storage not available, using in-memory photos.");
}

// -----------------------------------------------------------------------------
// 3. SOUND ENGINE & REAL MEME AUDIO PLAYER
// -----------------------------------------------------------------------------
let audioCtx = null;
let currentMemeAudio = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, type = 'sine', duration = 0.2, gainVal = 0.15) {
  if (!isSoundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) {}
}

// Play Real Meme Audio File for each Legend
function playMemeSound(soundUrl) {
  if (!isSoundEnabled || !soundUrl) return;
  try {
    stopMemeSound();
    currentMemeAudio = new Audio(soundUrl);
    currentMemeAudio.volume = 0.9;
    const playPromise = currentMemeAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn("Meme sound playback:", err);
      });
    }
  } catch (err) {
    console.warn("Audio error:", err);
  }
}

// Stop current playing meme audio
function stopMemeSound() {
  if (currentMemeAudio) {
    try {
      currentMemeAudio.pause();
      currentMemeAudio.currentTime = 0;
    } catch (e) {}
  }
}

// Celebration & Interaction Sound Effects
const SoundFX = {
  click: () => playTone(600, 'triangle', 0.1, 0.2),
  boing: () => {
    if (!isSoundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch(e){}
  },
  fanfare: () => {
    if (!isSoundEnabled) return;
    const notes = [392, 523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 'triangle', 0.4, 0.2), i * 140);
    });
  },
  whoosh: () => {
    if (!isSoundEnabled) return;
    playTone(320, 'sine', 0.25, 0.2);
    setTimeout(() => playTone(540, 'sine', 0.2, 0.15), 80);
  },
  celebrate: () => {
    if (!isSoundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 'triangle', 0.5, 0.22), i * 160);
    });
  },
  characterSound: (friendOrId) => {
    if (!isSoundEnabled) return;
    if (typeof friendOrId === 'object' && friendOrId.sound) {
      playMemeSound(friendOrId.sound);
    } else if (typeof friendOrId === 'number') {
      const found = ALL_FRIENDS_DATA.find(f => f.id === friendOrId);
      if (found && found.sound) playMemeSound(found.sound);
    }
  }
};

// -----------------------------------------------------------------------------
// 4. CANVAS FX: CONFETTI & FIREWORKS PARTICLES
// -----------------------------------------------------------------------------
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let fireworks = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
  constructor(x, y, speedX, speedY) {
    this.x = x || Math.random() * canvas.width;
    this.y = y || -20;
    this.size = Math.random() * 10 + 6;
    this.speedX = speedX || (Math.random() - 0.5) * 6;
    this.speedY = speedY || Math.random() * 5 + 3;
    this.rotation = Math.random() * 360;
    this.rotSpeed = (Math.random() - 0.5) * 10;
    this.color = ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#9b59b6', '#ffffff', '#ffd32a'][Math.floor(Math.random() * 7)];
    this.life = 1;
    this.decay = Math.random() * 0.008 + 0.004;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotSpeed;
    this.speedY += 0.08;
    this.life -= this.decay;
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = Math.max(0, this.life);
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
    ctx.restore();
  }
}

class FireworkParticle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 7 + 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.color = color;
    this.alpha = 1;
    this.decay = Math.random() * 0.02 + 0.015;
    this.size = Math.random() * 3 + 2;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05;
    this.alpha -= this.decay;
  }
  draw() {
    ctx.save();
    ctx.fillStyle = this.color;
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function launchConfettiBurst(x, y, count = 75) {
  const originX = x || canvas.width / 2;
  const originY = y || canvas.height / 2;
  for (let i = 0; i < count; i++) {
    const speedX = (Math.random() - 0.5) * 18;
    const speedY = (Math.random() - 0.7) * 20;
    particles.push(new ConfettiParticle(originX, originY, speedX, speedY));
  }
}

function launchFirework(x, y) {
  const colors = ['#ff4757', '#ffa502', '#2ed573', '#70a1ff', '#e056fd', '#ffd32a'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 45; i++) {
    fireworks.push(new FireworkParticle(x, y, color));
  }
}

let finaleFireworksInterval = null;

function animateFX() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].life <= 0 || particles[i].y > canvas.height + 50) {
      particles.splice(i, 1);
    }
  }

  for (let i = fireworks.length - 1; i >= 0; i--) {
    fireworks[i].update();
    fireworks[i].draw();
    if (fireworks[i].alpha <= 0) {
      fireworks.splice(i, 1);
    }
  }

  requestAnimationFrame(animateFX);
}
animateFX();

// -----------------------------------------------------------------------------
// 5. PHOTO RESOLUTION: LOCAL FILE / CUSTOM PHOTO / CLEAN CARTOON FALLBACK
// -----------------------------------------------------------------------------
function getFriendImageSrc(friend) {
  if (customPhotos[friend.id]) {
    return customPhotos[friend.id];
  }
  return encodeURI(friend.image);
}

// Generates an emergency SVG Data URI badge if an image file path is ever broken
function createFallbackAvatarDataUri(nickname) {
  const emoji = nickname.split(' ').pop() || '⭐';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <circle cx="100" cy="100" r="95" fill="#f39c12" stroke="#ffffff" stroke-width="6"/>
    <text x="100" y="125" font-size="75" text-anchor="middle">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// -----------------------------------------------------------------------------
// 6. INITIALIZATION & DOM REFERENCES
// -----------------------------------------------------------------------------
const welcomeScreen = document.getElementById('welcome-screen');
const showcaseScreen = document.getElementById('showcase-screen');
const finaleScreen = document.getElementById('finale-screen');

const cartonBox = document.getElementById('carton-box');
const launchBtn = document.getElementById('launch-btn');
const skipIntroBtn = document.getElementById('skip-intro-btn');
const soundBtn = document.getElementById('sound-btn');
const addFriendBtn = document.getElementById('add-friend-btn');

// Showcase Card DOM Elements
const characterCard = document.getElementById('character-card');
const charImage = document.getElementById('char-image');
const stickerFrame = document.getElementById('sticker-frame');
const propContainer = document.getElementById('prop-container');
const charOrderTag = document.getElementById('char-order-tag');
const charNickname = document.getElementById('char-nickname');
const charQuote = document.getElementById('char-quote');
const charDesc = document.getElementById('char-desc');
const charStats = document.getElementById('char-stats');
const timerBar = document.getElementById('timer-bar');
const timerText = document.getElementById('timer-text');
const dotsContainer = document.getElementById('dots-container');

// Squad Filter Buttons
const squad5Btn = document.getElementById('squad-5-btn');
const squadAllBtn = document.getElementById('squad-all-btn');
const finaleSquad5Btn = document.getElementById('finale-squad-5-btn');
const finaleSquadAllBtn = document.getElementById('finale-squad-all-btn');

const prevBtn = document.getElementById('prev-btn');
const pauseBtn = document.getElementById('pause-btn');
const nextBtn = document.getElementById('next-btn');

const squadGrid = document.getElementById('squad-grid');
const watchAgainBtn = document.getElementById('watch-again-btn');
const shareBtn = document.getElementById('share-btn');
const toastMsg = document.getElementById('toast-msg');

// Modal Elements (Add Legend)
const addFriendModal = document.getElementById('add-friend-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelAddBtn = document.getElementById('cancel-add-btn');
const addFriendForm = document.getElementById('add-friend-form');
const newFriendPhoto = document.getElementById('new-friend-photo');
const previewImg = document.getElementById('preview-img');
const previewStickerFrame = document.getElementById('preview-sticker-frame');
const newThemeSelect = document.getElementById('new-theme');
const customFriendsManager = document.getElementById('custom-friends-manager');
const customFriendsList = document.getElementById('custom-friends-list');
const customCount = document.getElementById('custom-count');

// Generate tracker dots based on active squad
function initDots() {
  dotsContainer.innerHTML = '';
  currentFriendsList.forEach((friend, idx) => {
    const dot = document.createElement('div');
    dot.className = `dot ${idx === currentIndex ? 'active' : ''}`;
    dot.textContent = idx + 1;
    dot.title = friend.nickname;
    dot.addEventListener('click', () => {
      SoundFX.click();
      goToFriend(idx);
    });
    dotsContainer.appendChild(dot);
  });
}

// Squad Selection Mode Handlers
function setSquadMode(showAll) {
  isShowingAllSquad = showAll;
  currentFriendsList = showAll ? ALL_FRIENDS_DATA : ALL_FRIENDS_DATA.slice(0, 5);

  if (squad5Btn && squadAllBtn) {
    squad5Btn.classList.toggle('active', !showAll);
    squadAllBtn.classList.toggle('active', showAll);
  }

  if (finaleSquad5Btn && finaleSquadAllBtn) {
    finaleSquad5Btn.classList.toggle('active', !showAll);
    finaleSquadAllBtn.classList.toggle('active', showAll);
  }

  currentIndex = 0;
  initDots();

  if (showcaseScreen.classList.contains('active')) {
    displayFriend(0);
  } else if (finaleScreen.classList.contains('active')) {
    renderFinaleSquad();
  }
}

if (squad5Btn) squad5Btn.addEventListener('click', () => { SoundFX.click(); setSquadMode(false); });
if (squadAllBtn) squadAllBtn.addEventListener('click', () => { SoundFX.click(); setSquadMode(true); });
if (finaleSquad5Btn) finaleSquad5Btn.addEventListener('click', () => { SoundFX.click(); setSquadMode(false); });
if (finaleSquadAllBtn) finaleSquadAllBtn.addEventListener('click', () => { SoundFX.click(); setSquadMode(true); });

// Initialize with All 11 members active!
setSquadMode(true);

// -----------------------------------------------------------------------------
// 7. CARTON BOX OPENING & LAUNCH SEQUENCE
// -----------------------------------------------------------------------------
function triggerBoxOpening() {
  if (boxOpened) return;
  boxOpened = true;

  SoundFX.boing();
  cartonBox.classList.add('shaking');

  setTimeout(() => {
    cartonBox.classList.remove('shaking');
    cartonBox.classList.add('opened');
    SoundFX.fanfare();

    // Burst confetti from the center of the box
    const rect = cartonBox.getBoundingClientRect();
    launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 90);

    // After animation, switch to showcase
    setTimeout(() => {
      welcomeScreen.classList.remove('active');
      showcaseScreen.classList.add('active');
      skipIntroBtn.style.display = 'inline-flex';
      startShowcase();
    }, 1200);
  }, 650);
}

launchBtn.addEventListener('click', triggerBoxOpening);
cartonBox.addEventListener('click', triggerBoxOpening);

// -----------------------------------------------------------------------------
// 8. 6-SECOND CHARACTER SHOWCASE LOGIC
// -----------------------------------------------------------------------------
function startShowcase() {
  currentIndex = 0;
  displayFriend(currentIndex);
}

function displayFriend(index) {
  const friend = currentFriendsList[index];
  if (!friend) return;

  // Clear existing timer & stop any currently playing meme sound
  clearInterval(timerInterval);
  stopMemeSound();
  remainingTimeMs = DURATION_MS;
  updateTimerUI();

  // Play transition whoosh & specific character Meme Audio!
  SoundFX.whoosh();
  setTimeout(() => playMemeSound(friend.sound), 180);

  // Update card class themes & animation
  characterCard.className = `character-card ${friend.theme} ${friend.animation}`;

  // Image & Cartoon Frame Props
  charImage.onerror = function() {
    this.onerror = null;
    this.src = createFallbackAvatarDataUri(friend.nickname);
  };
  charImage.src = getFriendImageSrc(friend);

  // Insert personality props
  propContainer.innerHTML = '';
  friend.props.forEach(prop => {
    const span = document.createElement('span');
    span.className = `prop-badge ${prop.class}`;
    span.textContent = prop.text;
    propContainer.appendChild(span);
  });

  // Text details with total count
  const padIndex = (index + 1) < 10 ? `0${index + 1}` : `${index + 1}`;
  const padTotal = currentFriendsList.length < 10 ? `0${currentFriendsList.length}` : `${currentFriendsList.length}`;
  charOrderTag.textContent = `LEGEND #${padIndex} / ${padTotal}`;
  charNickname.textContent = friend.nickname;
  charQuote.textContent = friend.quote;
  charDesc.textContent = friend.description;

  // Personality Stat Bars
  charStats.innerHTML = '';
  friend.stats.forEach(st => {
    const statItem = document.createElement('div');
    statItem.className = 'stat-item';
    statItem.innerHTML = `
      <div class="stat-header">
        <span>${st.name}</span>
        <strong>${st.val}</strong>
      </div>
      <div class="stat-track">
        <div class="stat-fill" style="width: 0%; background: ${st.color}"></div>
      </div>
    `;
    charStats.appendChild(statItem);
  });

  // Animate stat bars filling up smoothly
  setTimeout(() => {
    const fills = charStats.querySelectorAll('.stat-fill');
    friend.stats.forEach((st, i) => {
      if (fills[i]) fills[i].style.width = st.val.includes('%') ? st.val : '85%';
    });
  }, 200);

  // Update Tracker Dots
  const dots = dotsContainer.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.classList.remove('active', 'completed');
    if (i === index) dot.classList.add('active');
    else if (i < index) dot.classList.add('completed');
  });

  // Confetti mini burst for each friend
  const cardRect = characterCard.getBoundingClientRect();
  launchConfettiBurst(cardRect.left + cardRect.width / 2, cardRect.top + 80, 25);

  // Start 6-Second Timer Countdown
  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  isPaused = false;
  pauseBtn.innerHTML = '⏸️ Pause';

  const tickRate = 50; // update every 50ms for buttery-smooth progress bar
  timerInterval = setInterval(() => {
    if (isPaused) return;

    remainingTimeMs -= tickRate;
    if (remainingTimeMs <= 0) {
      remainingTimeMs = 0;
      updateTimerUI();
      clearInterval(timerInterval);
      nextFriend();
    } else {
      updateTimerUI();
    }
  }, tickRate);
}

function updateTimerUI() {
  const percentage = ((DURATION_MS - remainingTimeMs) / DURATION_MS) * 100;
  timerBar.style.width = `${percentage}%`;
  const secondsLeft = (remainingTimeMs / 1000).toFixed(1);
  timerText.textContent = `${secondsLeft}s remaining`;
}

function nextFriend() {
  if (currentIndex < currentFriendsList.length - 1) {
    currentIndex++;
    displayFriend(currentIndex);
  } else {
    showFinale();
  }
}

function prevFriend() {
  if (currentIndex > 0) {
    currentIndex--;
    displayFriend(currentIndex);
  } else {
    goToFriend(currentFriendsList.length - 1);
  }
}

function goToFriend(index) {
  currentIndex = index;
  displayFriend(currentIndex);
}

// Navigation Controls
nextBtn.addEventListener('click', () => {
  SoundFX.click();
  nextFriend();
});

prevBtn.addEventListener('click', () => {
  SoundFX.click();
  prevFriend();
});

pauseBtn.addEventListener('click', () => {
  SoundFX.click();
  isPaused = !isPaused;
  pauseBtn.innerHTML = isPaused ? '▶️ Resume' : '⏸️ Pause';
  if (currentMemeAudio) {
    if (isPaused) currentMemeAudio.pause();
    else currentMemeAudio.play().catch(() => {});
  }
});

// Hovering card pauses timer automatically for easy viewing
characterCard.addEventListener('mouseenter', () => {
  isPaused = true;
});
characterCard.addEventListener('mouseleave', () => {
  isPaused = false;
});

// Skip Intro button jumps directly to Finale
skipIntroBtn.addEventListener('click', () => {
  SoundFX.click();
  stopMemeSound();
  showFinale();
});

// -----------------------------------------------------------------------------
// 9. GRAND FINALE SCREEN: ALL LEGENDS TOGETHER
// -----------------------------------------------------------------------------
function showFinale() {
  clearInterval(timerInterval);
  showcaseScreen.classList.remove('active');
  welcomeScreen.classList.remove('active');
  finaleScreen.classList.add('active');
  skipIntroBtn.style.display = 'none';

  SoundFX.celebrate();
  renderFinaleSquad();

  // Celebration fireworks loop
  launchConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, 120);

  if (finaleFireworksInterval) clearInterval(finaleFireworksInterval);
  finaleFireworksInterval = setInterval(() => {
    if (!finaleScreen.classList.contains('active')) {
      clearInterval(finaleFireworksInterval);
      return;
    }
    const rx = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
    const ry = Math.random() * (canvas.height * 0.6) + 50;
    launchFirework(rx, ry);
  }, 700);
}

function renderFinaleSquad() {
  squadGrid.innerHTML = '';
  // Show active list in the squad grid
  currentFriendsList.forEach((friend) => {
    const card = document.createElement('div');
    card.className = `squad-card ${friend.theme}`;
    card.innerHTML = `
      <div class="squad-avatar-box">
        <img class="squad-avatar-img" src="${getFriendImageSrc(friend)}" onerror="this.onerror=null;this.src='${createFallbackAvatarDataUri(friend.nickname)}'" alt="${friend.nickname}">
        <span class="squad-badge-num">#${friend.id}</span>
      </div>
      <div class="squad-card-name">${friend.nickname}</div>
      <div class="squad-card-role">${friend.title}</div>
      <p class="squad-card-funny">${friend.quote}</p>
    `;

    // Interactive click on squad card plays their real meme audio!
    card.addEventListener('click', () => {
      stopMemeSound();
      playMemeSound(friend.sound);
      const rect = card.getBoundingClientRect();
      launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
      showToast(`Legend: ${friend.nickname}!`);
    });

    squadGrid.appendChild(card);
  });
}

// Watch Again replay button
watchAgainBtn.addEventListener('click', () => {
  SoundFX.click();
  stopMemeSound();
  if (finaleFireworksInterval) clearInterval(finaleFireworksInterval);
  finaleScreen.classList.remove('active');

  // Reset box state
  boxOpened = false;
  cartonBox.classList.remove('opened', 'shaking');

  welcomeScreen.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Share button
shareBtn.addEventListener('click', () => {
  SoundFX.click();
  const textToCopy = `Check out our squad: CRAZY CREATORS – The World of Legendary Friends! 🚀 Normal people not allowed, only legends!`;
  navigator.clipboard.writeText(textToCopy).then(() => {
    showToast("🎉 Squad invite message copied to clipboard!");
  }).catch(() => {
    showToast("🎉 Shared to legendary friends!");
  });
});

function showToast(msg) {
  toastMsg.textContent = msg;
  toastMsg.classList.add('show');
  setTimeout(() => toastMsg.classList.remove('show'), 2800);
}

// -----------------------------------------------------------------------------
// 10. SOUND TOGGLE
// -----------------------------------------------------------------------------
soundBtn.addEventListener('click', () => {
  isSoundEnabled = !isSoundEnabled;
  soundBtn.querySelector('.icon').textContent = isSoundEnabled ? '🔊' : '🔇';
  soundBtn.querySelector('.label').textContent = isSoundEnabled ? 'Sound ON' : 'Sound OFF';
  if (!isSoundEnabled) {
    stopMemeSound();
  } else {
    SoundFX.click();
  }
});

// -----------------------------------------------------------------------------
// 11. ADD NEW LEGEND MODAL & MANAGER
// -----------------------------------------------------------------------------
let newUploadedPhotoData = null;

// Photo File Selection & Live Preview
if (newFriendPhoto) {
  newFriendPhoto.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        newUploadedPhotoData = event.target.result;
        if (previewImg) previewImg.src = event.target.result;
        showToast("📸 Photo loaded in sticker preview!");
      };
      reader.readAsDataURL(file);
    }
  });
}

// Live Theme Selector change updates Preview Frame glow
if (newThemeSelect) {
  newThemeSelect.addEventListener('change', () => {
    const theme = newThemeSelect.value;
    if (previewStickerFrame) {
      previewStickerFrame.className = `sticker-frame preview-frame ${theme}`;
    }
  });
}

// Open Modal
if (addFriendBtn) {
  addFriendBtn.addEventListener('click', () => {
    SoundFX.click();
    renderCustomFriendsManager();
    addFriendModal.classList.add('open');
  });
}

// Close Modal
function closeAddModal() {
  if (addFriendModal) addFriendModal.classList.remove('open');
}

if (closeModalBtn) closeModalBtn.addEventListener('click', () => { SoundFX.click(); closeAddModal(); });
if (cancelAddBtn) cancelAddBtn.addEventListener('click', () => { SoundFX.click(); closeAddModal(); });

if (addFriendModal) {
  addFriendModal.addEventListener('click', (e) => {
    if (e.target === addFriendModal) closeAddModal();
  });
}

// Handle Form Submit to Add New Legend
if (addFriendForm) {
  addFriendForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nickname = document.getElementById('new-nickname').value.trim();
    const title = document.getElementById('new-title').value.trim();
    const quote = document.getElementById('new-quote').value.trim();
    const desc = document.getElementById('new-desc').value.trim();

    const stat1Name = document.getElementById('new-stat1-name').value.trim() || 'Skill';
    const stat1Val = document.getElementById('new-stat1-val').value.trim() || '99%';
    const stat2Name = document.getElementById('new-stat2-name').value.trim() || 'Focus';
    const stat2Val = document.getElementById('new-stat2-val').value.trim() || '50%';
    const stat3Name = document.getElementById('new-stat3-name').value.trim() || 'Power';
    const stat3Val = document.getElementById('new-stat3-val').value.trim() || '100%';

    const theme = newThemeSelect ? newThemeSelect.value : 'theme-gaming';
    const photo = newUploadedPhotoData || 'images/Late%20Coming%20Minister.jpeg';

    const newId = BASE_FRIENDS_DATA.length + userAddedLegends.length + 1;

    // Build the new legend according to the exact structure
    const newFriend = {
      id: newId,
      nickname: nickname,
      title: title,
      image: photo,
      theme: theme,
      animation: 'anim-bounce',
      quote: `"${quote.replace(/^"|"$/g, '')}"`,
      description: desc,
      stats: [
        { name: stat1Name, val: stat1Val, color: '#00f2fe' },
        { name: stat2Name, val: stat2Val, color: '#ff4757' },
        { name: stat3Name, val: stat3Val, color: '#ffa502' }
      ],
      props: [
        { text: '👑', class: 'prop-top-right' },
        { text: '⚡', class: 'prop-top-left' },
        { text: '🍕', class: 'prop-bottom-left' },
        { text: '😎', class: 'prop-bottom-right' }
      ],
      isCustom: true
    };

    userAddedLegends.push(newFriend);
    try {
      localStorage.setItem('crazy_creators_added_friends', JSON.stringify(userAddedLegends));
    } catch(err){}

    rebuildFriendsData();
    initDots();
    renderCustomFriendsManager();

    // Reset form
    addFriendForm.reset();
    newUploadedPhotoData = null;
    if (previewImg) previewImg.src = 'images/Late%20Coming%20Minister.jpeg';

    closeAddModal();

    // Fanfare sound & celebratory particles
    SoundFX.fanfare();
    launchConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, 90);
    showToast(`🎉 ${nickname} has joined the Legendary Squad!`);

    // Jump to the newly added friend immediately in showcase
    if (showcaseScreen.classList.contains('active')) {
      goToFriend(currentFriendsList.length - 1);
    } else if (finaleScreen.classList.contains('active')) {
      renderFinaleSquad();
    }
  });
}

// Render list of custom-added friends so user can review or delete them
function renderCustomFriendsManager() {
  if (!customFriendsManager || !customFriendsList) return;

  if (userAddedLegends.length === 0) {
    customFriendsManager.style.display = 'none';
    return;
  }

  customFriendsManager.style.display = 'block';
  if (customCount) customCount.textContent = userAddedLegends.length;
  customFriendsList.innerHTML = '';

  userAddedLegends.forEach((friend, idx) => {
    const item = document.createElement('div');
    item.className = 'custom-friend-item';
    item.innerHTML = `
      <div class="custom-friend-meta">
        <img class="custom-friend-thumb" src="${getFriendImageSrc(friend)}" onerror="this.onerror=null;this.src='${createFallbackAvatarDataUri(friend.nickname)}'" alt="${friend.nickname}">
        <div>
          <strong style="color: #fff; font-family: var(--font-comic);">${friend.nickname}</strong>
          <div style="font-size: 0.8rem; color: #a4b0be;">${friend.title}</div>
        </div>
      </div>
      <button class="delete-legend-btn" data-id="${friend.id}">🗑️ Remove</button>
    `;

    item.querySelector('.delete-legend-btn').addEventListener('click', () => {
      SoundFX.click();
      userAddedLegends = userAddedLegends.filter(f => f.id !== friend.id);
      try {
        localStorage.setItem('crazy_creators_added_friends', JSON.stringify(userAddedLegends));
      } catch(err){}
      rebuildFriendsData();
      initDots();
      renderCustomFriendsManager();
      showToast(`Removed from squad!`);
      if (showcaseScreen.classList.contains('active')) {
        displayFriend(0);
      } else if (finaleScreen.classList.contains('active')) {
        renderFinaleSquad();
      }
    });

    customFriendsList.appendChild(item);
  });
}

// Initialize Custom Friends on start
renderCustomFriendsManager();
