/* ============================================
   WORD MERGE 2048 – GAME ENGINE
   ============================================ */

// ===== VOCABULARY DATA =====
const THEMES = {
  size: {
    name: "Size", icon: "📏", unlockScore: 0,
    words: [
      { word: "tiny", meaning: "Very very small", example: "The ant is tiny." },
      { word: "minuscule", meaning: "Extremely small, barely visible", example: "The text was minuscule." },
      { word: "petite", meaning: "Small and delicate", example: "She has a petite figure." },
      { word: "small", meaning: "Not large in size", example: "I live in a small house." },
      { word: "little", meaning: "Small in size or amount", example: "A little bird sat on the branch." },
      { word: "compact", meaning: "Small but efficiently arranged", example: "This is a compact car." },
      { word: "moderate", meaning: "Average, not extreme", example: "The room is a moderate size." },
      { word: "medium", meaning: "Middle-sized", example: "I want a medium coffee." },
      { word: "substantial", meaning: "Considerable in size", example: "He earned a substantial salary." },
      { word: "large", meaning: "Big in size", example: "We need a large table." },
      { word: "big", meaning: "Of great size", example: "That is a big dog!" },
      { word: "grand", meaning: "Impressive and large", example: "The grand palace amazed everyone." },
      { word: "huge", meaning: "Extremely large", example: "A huge wave crashed on shore." },
      { word: "enormous", meaning: "Very large, immense", example: "An enormous crowd gathered." },
      { word: "giant", meaning: "Exceptionally large", example: "A giant statue stands in the park." },
      { word: "massive", meaning: "Very large, heavy, and solid", example: "A massive earthquake shook the city." },
      { word: "colossal", meaning: "Extraordinarily large", example: "The colossal building towered above." },
      { word: "titanic", meaning: "Of exceptional size and power", example: "A titanic effort was needed." },
      { word: "gargantuan", meaning: "Enormously large", example: "The gargantuan feast fed hundreds." },
      { word: "infinite", meaning: "Without limits, boundless", example: "The universe seems infinite." }
    ]
  },
  animals: {
    name: "Animals", icon: "🐾", unlockScore: 0,
    words: [
      { word: "ant", meaning: "A tiny insect that lives in colonies", example: "The ant carried food to its nest." },
      { word: "mouse", meaning: "A small rodent", example: "A mouse ran across the floor." },
      { word: "frog", meaning: "A small amphibian that jumps", example: "The frog jumped into the pond." },
      { word: "rabbit", meaning: "A furry animal with long ears", example: "The rabbit hopped through the garden." },
      { word: "cat", meaning: "A small furry pet", example: "My cat sleeps all day." },
      { word: "dog", meaning: "A loyal pet animal", example: "The dog wagged its tail happily." },
      { word: "wolf", meaning: "A wild canine predator", example: "The wolf howled at the moon." },
      { word: "deer", meaning: "A graceful forest animal", example: "A deer crossed the road." },
      { word: "lion", meaning: "The king of the jungle", example: "The lion roared loudly." },
      { word: "bear", meaning: "A large, strong mammal", example: "The bear caught a fish." },
      { word: "horse", meaning: "A large animal used for riding", example: "She rides her horse every morning." },
      { word: "rhino", meaning: "A large animal with a horn", example: "The rhino charged at the jeep." },
      { word: "hippo", meaning: "A large semi-aquatic animal", example: "The hippo rested in the river." },
      { word: "giraffe", meaning: "The tallest animal on Earth", example: "The giraffe ate leaves from the tree." },
      { word: "elephant", meaning: "The largest land animal", example: "The elephant sprayed water with its trunk." },
      { word: "orca", meaning: "A powerful ocean predator", example: "The orca leaped out of the water." },
      { word: "mammoth", meaning: "A huge prehistoric animal", example: "The woolly mammoth lived in ice ages." },
      { word: "T-Rex", meaning: "A giant dinosaur predator", example: "T-Rex was the most feared dinosaur." },
      { word: "dragon", meaning: "A mythical flying beast", example: "The dragon breathed fire." },
      { word: "leviathan", meaning: "A legendary sea monster", example: "The leviathan ruled the deep ocean." }
    ]
  },
  fruits: {
    name: "Fruits", icon: "🍎", unlockScore: 0,
    words: [
      { word: "berry", meaning: "A tiny sweet fruit", example: "I picked a wild berry." },
      { word: "grape", meaning: "A small round fruit in clusters", example: "Grapes grow on vines." },
      { word: "cherry", meaning: "A small red fruit with a pit", example: "Cherry blossoms are beautiful." },
      { word: "plum", meaning: "A round purple fruit", example: "This plum is very juicy." },
      { word: "fig", meaning: "A soft sweet fruit", example: "Fig jam tastes delicious." },
      { word: "kiwi", meaning: "A fuzzy brown fruit, green inside", example: "Kiwi is rich in vitamin C." },
      { word: "lemon", meaning: "A sour yellow citrus fruit", example: "Add lemon to the tea." },
      { word: "lime", meaning: "A small green citrus fruit", example: "Lime juice is refreshing." },
      { word: "orange", meaning: "A round citrus fruit", example: "I drink orange juice every morning." },
      { word: "peach", meaning: "A soft fuzzy fruit", example: "The peach was sweet and ripe." },
      { word: "apple", meaning: "A common crunchy fruit", example: "An apple a day keeps the doctor away." },
      { word: "mango", meaning: "A tropical sweet fruit", example: "Mango smoothies are my favorite." },
      { word: "pear", meaning: "A sweet fruit shaped like a bell", example: "The pear was perfectly ripe." },
      { word: "coconut", meaning: "A large tropical fruit with a shell", example: "Coconut water is very refreshing." },
      { word: "papaya", meaning: "A large tropical orange fruit", example: "Papaya helps with digestion." },
      { word: "pineapple", meaning: "A large spiky tropical fruit", example: "Pineapple tastes sweet and tangy." },
      { word: "melon", meaning: "A large sweet fruit", example: "Melon is great in summer." },
      { word: "watermelon", meaning: "A very large juicy fruit", example: "We shared a huge watermelon." }
    ]
  },
  science: {
    name: "Science", icon: "🔬", unlockScore: 0,
    words: [
      { word: "atom", meaning: "The smallest unit of matter", example: "Everything is made of atoms." },
      { word: "quark", meaning: "A fundamental particle", example: "Quarks combine to form protons." },
      { word: "electron", meaning: "A negatively charged particle", example: "Electrons orbit the nucleus." },
      { word: "proton", meaning: "A positively charged particle", example: "Protons are in the nucleus." },
      { word: "molecule", meaning: "Two or more atoms bonded together", example: "Water is a molecule of H2O." },
      { word: "cell", meaning: "The basic unit of life", example: "The human body has trillions of cells." },
      { word: "tissue", meaning: "A group of similar cells", example: "Muscle tissue helps us move." },
      { word: "organ", meaning: "A body part with a specific function", example: "The heart is a vital organ." },
      { word: "organism", meaning: "A living thing", example: "Every organism needs water." },
      { word: "species", meaning: "A group of similar organisms", example: "There are millions of species on Earth." },
      { word: "ecosystem", meaning: "A community of living things", example: "The coral reef is a rich ecosystem." },
      { word: "biome", meaning: "A large natural habitat", example: "The desert is a dry biome." },
      { word: "continent", meaning: "A large land mass", example: "Asia is the largest continent." },
      { word: "planet", meaning: "A celestial body orbiting a star", example: "Earth is our planet." },
      { word: "star", meaning: "A luminous ball of gas", example: "The Sun is our nearest star." },
      { word: "nebula", meaning: "A giant cloud of gas in space", example: "Stars are born in nebulas." },
      { word: "galaxy", meaning: "A system of millions of stars", example: "We live in the Milky Way galaxy." },
      { word: "supercluster", meaning: "A group of galaxies", example: "The Laniakea supercluster contains our galaxy." },
      { word: "universe", meaning: "All of space and time", example: "The universe is constantly expanding." },
      { word: "multiverse", meaning: "Many possible universes", example: "Some scientists believe in the multiverse." }
    ]
  },
  emotions: {
    name: "Emotions", icon: "😊", unlockScore: 0,
    words: [
      { word: "calm", meaning: "Peaceful and relaxed", example: "The lake was calm and still." },
      { word: "content", meaning: "Satisfied and comfortable", example: "I feel content with my life." },
      { word: "pleased", meaning: "Feeling happy about something", example: "I am pleased with the results." },
      { word: "glad", meaning: "Happy about something specific", example: "I am glad you came." },
      { word: "happy", meaning: "Feeling joy", example: "She looks happy today." },
      { word: "cheerful", meaning: "Noticeably happy and bright", example: "He has a cheerful personality." },
      { word: "delighted", meaning: "Very pleased", example: "We are delighted to meet you." },
      { word: "thrilled", meaning: "Extremely excited and happy", example: "I was thrilled by the surprise." },
      { word: "excited", meaning: "Very enthusiastic and eager", example: "The kids are excited about the trip." },
      { word: "ecstatic", meaning: "Overwhelmingly happy", example: "She was ecstatic when she won." },
      { word: "euphoric", meaning: "Intensely happy and confident", example: "The team felt euphoric after victory." },
      { word: "blissful", meaning: "Extremely happy; full of joy", example: "They spent a blissful day together." },
      { word: "overjoyed", meaning: "Extremely happy, beyond joy", example: "He was overjoyed at the news." },
      { word: "elated", meaning: "Exhilarated, very proud and happy", example: "She felt elated after her promotion." },
      { word: "rapturous", meaning: "Full of intense delight", example: "The audience gave a rapturous applause." },
      { word: "exhilarated", meaning: "Feeling very alive and happy", example: "I felt exhilarated after the hike." },
      { word: "jubilant", meaning: "Triumphantly joyful", example: "The jubilant crowd celebrated the win." },
      { word: "rhapsodic", meaning: "Extremely enthusiastic; ecstatic", example: "He gave a rhapsodic review." },
      { word: "enchanted", meaning: "Charmed and delighted", example: "She was enchanted by the garden." },
      { word: "transcendent", meaning: "Beyond ordinary experience", example: "It was a transcendent moment of joy." }
    ]
  },
  occupations: {
    name: "Occupations", icon: "💼", unlockScore: 0,
    words: [
      { word: "intern", meaning: "A trainee gaining experience", example: "She started as an intern." },
      { word: "assistant", meaning: "A helper in a role", example: "The assistant organized the files." },
      { word: "clerk", meaning: "An office or store worker", example: "The clerk processed the paperwork." },
      { word: "technician", meaning: "A skilled technical worker", example: "The technician fixed the machine." },
      { word: "specialist", meaning: "An expert in a specific area", example: "She is a marketing specialist." },
      { word: "analyst", meaning: "Someone who analyzes data", example: "The analyst prepared a detailed report." },
      { word: "engineer", meaning: "A person who builds or designs", example: "The engineer designed the bridge." },
      { word: "designer", meaning: "A person who creates designs", example: "The designer made a beautiful logo." },
      { word: "manager", meaning: "A person who leads a team", example: "The manager organized the meeting." },
      { word: "director", meaning: "A senior leader of a department", example: "The director approved the project." },
      { word: "executive", meaning: "A top-level business leader", example: "The executive made the final decision." },
      { word: "consultant", meaning: "An expert advisor", example: "We hired a consultant for advice." },
      { word: "professor", meaning: "A senior university teacher", example: "The professor gave an inspiring lecture." },
      { word: "scientist", meaning: "A person who studies science", example: "The scientist discovered a new element." },
      { word: "architect", meaning: "A designer of buildings", example: "The architect designed a modern home." },
      { word: "surgeon", meaning: "A doctor who performs operations", example: "The surgeon saved the patient's life." },
      { word: "diplomat", meaning: "A government representative abroad", example: "The diplomat negotiated peace talks." },
      { word: "ambassador", meaning: "The highest-ranking diplomat", example: "The ambassador met the president." },
      { word: "chancellor", meaning: "A head of state or university", example: "The chancellor addressed the nation." },
      { word: "visionary", meaning: "An innovative forward-thinking leader", example: "She is a visionary in technology." }
    ]
  },
  space: {
    name: "Space", icon: "🚀", unlockScore: 0,
    words: [
      { word: "dust", meaning: "Tiny particles floating in space", example: "Space dust forms new stars." },
      { word: "asteroid", meaning: "A rocky body orbiting the Sun", example: "An asteroid flew past Earth." },
      { word: "comet", meaning: "An icy body with a glowing tail", example: "The comet lit up the night sky." },
      { word: "meteor", meaning: "A streak of light from space debris", example: "We saw a meteor shower last night." },
      { word: "moon", meaning: "A natural satellite of a planet", example: "The moon shines brightly tonight." },
      { word: "satellite", meaning: "An object orbiting a planet", example: "The satellite sends signals to Earth." },
      { word: "planet", meaning: "A large body orbiting a star", example: "Mars is the red planet." },
      { word: "dwarf star", meaning: "A small, faint star", example: "Our Sun will become a dwarf star." },
      { word: "star", meaning: "A luminous sphere of gas", example: "Each star is a distant sun." },
      { word: "red giant", meaning: "A dying, expanded star", example: "Betelgeuse is a red giant star." },
      { word: "pulsar", meaning: "A rapidly spinning neutron star", example: "The pulsar emits radio waves." },
      { word: "neutron star", meaning: "An extremely dense collapsed star", example: "A neutron star is incredibly heavy." },
      { word: "white dwarf", meaning: "A small, very dense dead star", example: "The white dwarf slowly cools down." },
      { word: "supernova", meaning: "An exploding star", example: "The supernova was visible for weeks." },
      { word: "nebula", meaning: "A huge cloud of gas and dust", example: "The nebula glowed with color." },
      { word: "black hole", meaning: "A region of extreme gravity", example: "Nothing can escape a black hole." },
      { word: "quasar", meaning: "A super-bright galactic core", example: "Quasars are the brightest objects." },
      { word: "galaxy", meaning: "A system of billions of stars", example: "The galaxy spirals through space." },
      { word: "supercluster", meaning: "A massive group of galaxies", example: "Our supercluster spans millions of light-years." },
      { word: "universe", meaning: "Everything that exists", example: "The universe began with the Big Bang." }
    ]
  },
  food: {
    name: "Food", icon: "🍽️", unlockScore: 0,
    words: [
      { word: "crumb", meaning: "A tiny piece of food", example: "Don't leave crumbs on the table." },
      { word: "morsel", meaning: "A small piece of food", example: "She ate every last morsel." },
      { word: "snack", meaning: "A small quick meal", example: "I need a snack between meals." },
      { word: "appetizer", meaning: "A small dish before the main meal", example: "The appetizer was delicious soup." },
      { word: "salad", meaning: "A dish of raw vegetables", example: "I ordered a fresh salad." },
      { word: "sandwich", meaning: "Bread with filling in between", example: "He made a turkey sandwich." },
      { word: "burger", meaning: "A meat patty in a bun", example: "The burger was perfectly grilled." },
      { word: "pasta", meaning: "Italian noodle dish", example: "I love creamy pasta." },
      { word: "steak", meaning: "A thick slice of grilled meat", example: "The steak was cooked medium-rare." },
      { word: "roast", meaning: "A large piece of roasted meat", example: "Sunday roast is a tradition." },
      { word: "feast", meaning: "A large, elaborate meal", example: "We prepared a feast for the holiday." },
      { word: "banquet", meaning: "A formal dinner for many guests", example: "The banquet had ten courses." },
      { word: "buffet", meaning: "A self-serve meal with many dishes", example: "The buffet had endless choices." },
      { word: "gala dinner", meaning: "An elegant formal dinner event", example: "The gala dinner raised funds for charity." },
      { word: "royal feast", meaning: "A magnificent meal fit for royalty", example: "The royal feast lasted for hours." },
      { word: "emperor's table", meaning: "The most luxurious dining", example: "The emperor's table had exotic dishes." },
      { word: "divine cuisine", meaning: "Heavenly, perfect food", example: "The chef created divine cuisine." },
      { word: "celestial banquet", meaning: "A feast of the gods", example: "It tasted like a celestial banquet." }
    ]
  },
  technology: {
    name: "Technology", icon: "💻", unlockScore: 0,
    words: [
      { word: "transistor", meaning: "A tiny electronic switch", example: "Transistors power all modern chips." },
      { word: "chip", meaning: "A small electronic circuit board", example: "The chip processes billions of calculations." },
      { word: "circuit", meaning: "A path for electric current", example: "The circuit connects all components." },
      { word: "sensor", meaning: "A device that detects changes", example: "The sensor measures temperature." },
      { word: "device", meaning: "An electronic tool or machine", example: "This device tracks your fitness." },
      { word: "gadget", meaning: "A small mechanical or electronic tool", example: "He loves buying new gadgets." },
      { word: "computer", meaning: "A machine that processes data", example: "I use my computer every day." },
      { word: "server", meaning: "A computer that provides services", example: "The server stores all our files." },
      { word: "network", meaning: "Connected computers sharing data", example: "The network connects all offices." },
      { word: "database", meaning: "An organized collection of data", example: "The database stores millions of records." },
      { word: "cloud", meaning: "Remote servers accessed via internet", example: "I save my photos to the cloud." },
      { word: "algorithm", meaning: "A step-by-step procedure", example: "The algorithm sorts data efficiently." },
      { word: "AI", meaning: "Artificial intelligence", example: "AI can recognize your face." },
      { word: "neural net", meaning: "A computing system like the brain", example: "The neural net learns from data." },
      { word: "quantum bit", meaning: "A unit of quantum information", example: "A quantum bit can be 0 and 1 at once." },
      { word: "quantum computer", meaning: "A computer using quantum physics", example: "Quantum computers solve complex problems." },
      { word: "nanotech", meaning: "Technology at atomic scale", example: "Nanotech could revolutionize medicine." },
      { word: "biotech", meaning: "Technology using biological systems", example: "Biotech creates new medical treatments." },
      { word: "singularity", meaning: "The point AI surpasses humans", example: "The singularity may change everything." },
      { word: "omniscience", meaning: "All-knowing intelligence", example: "True omniscience remains science fiction." }
    ]
  },
  power: {
    name: "Power Levels", icon: "⚡", unlockScore: 0,
    words: [
      { word: "spark", meaning: "A tiny flash of energy", example: "A spark ignited the fire." },
      { word: "flame", meaning: "A visible burning fire", example: "The candle flame flickered gently." },
      { word: "blaze", meaning: "A strong, bright fire", example: "The blaze lit up the forest." },
      { word: "inferno", meaning: "An intense, uncontrollable fire", example: "The building became an inferno." },
      { word: "storm", meaning: "A violent weather event", example: "The storm knocked down trees." },
      { word: "tempest", meaning: "A fierce, violent storm", example: "The tempest raged through the night." },
      { word: "cyclone", meaning: "A powerful rotating storm", example: "The cyclone devastated the coast." },
      { word: "hurricane", meaning: "A massive tropical storm", example: "The hurricane hit the island hard." },
      { word: "earthquake", meaning: "Violent shaking of the ground", example: "The earthquake measured 7.0." },
      { word: "tsunami", meaning: "A massive ocean wave", example: "The tsunami flooded coastal towns." },
      { word: "eruption", meaning: "A volcanic explosion", example: "The eruption sent ash into the sky." },
      { word: "meteor strike", meaning: "A space rock hitting Earth", example: "A meteor strike created this crater." },
      { word: "supernova", meaning: "An exploding star's energy", example: "The supernova outshone the galaxy." },
      { word: "gamma burst", meaning: "The most energetic explosion", example: "A gamma burst can destroy planets." },
      { word: "cosmic ray", meaning: "High-energy particles from space", example: "Cosmic rays bombard the Earth." },
      { word: "dark energy", meaning: "The force expanding the universe", example: "Dark energy pushes galaxies apart." },
      { word: "antimatter", meaning: "Opposite of normal matter", example: "Antimatter annihilates on contact." },
      { word: "singularity", meaning: "A point of infinite density", example: "A black hole contains a singularity." },
      { word: "big bang", meaning: "The birth of the universe", example: "The big bang created everything." },
      { word: "omnipotence", meaning: "Unlimited, infinite power", example: "Omnipotence means absolute power." }
    ]
  }
};

// ===== BALL COLORS (bright & vibrant for light theme) =====
const BALL_COLORS = [
  '#6366f1','#8b5cf6','#a855f7','#d946ef','#ec4899',
  '#f43f5e','#ef4444','#f97316','#f59e0b','#eab308',
  '#84cc16','#22c55e','#14b8a6','#06b6d4','#0ea5e9',
  '#3b82f6','#6366f1','#8b5cf6','#c084fc','#f0abfc'
];

// ===== SCREEN MANAGEMENT =====
function showWelcomeScreen() {
  document.getElementById('welcome-screen').classList.remove('hidden');
  document.getElementById('theme-select-screen').classList.add('hidden');
  document.getElementById('app').classList.add('hidden');
}

function showThemeSelectScreen() {
  document.getElementById('welcome-screen').classList.add('hidden');
  document.getElementById('theme-select-screen').classList.remove('hidden');
  document.getElementById('app').classList.add('hidden');
  buildThemeSelectGrid();
}

function showGameScreen() {
  document.getElementById('welcome-screen').classList.add('hidden');
  document.getElementById('theme-select-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  // Re-init canvas after showing
  setTimeout(() => { resizeCanvas(); }, 50);
}

function buildThemeSelectGrid() {
  const grid = document.getElementById('theme-select-grid');
  grid.innerHTML = '';
  for (const [key, theme] of Object.entries(THEMES)) {
    const unlocked = STATE.bestScore >= theme.unlockScore || theme.unlockScore === 0;
    const card = document.createElement('div');
    card.className = 'theme-select-card' + (!unlocked ? ' locked' : '');
    card.innerHTML = `
      <span class="theme-icon">${theme.icon}</span>
      <div class="theme-name">${theme.name}</div>
      <div class="theme-unlock-info">${unlocked ? theme.words.length + ' words' : '🔒 Score ' + theme.unlockScore.toLocaleString()}</div>
    `;
    if (unlocked) {
      card.addEventListener('click', () => {
        STATE.currentTheme = key;
        restartGame();
        showGameScreen();
      });
    }
    grid.appendChild(card);
  }
}

// ===== GAME STATE =====
const STATE = {
  canvas: null, ctx: null,
  width: 0, height: 0, dpr: 1,
  balls: [],
  currentTheme: 'size',
  nextLevel: 0,
  score: 0, bestScore: 0,
  gameOver: false, gameOverTimer: 0,
  mouseX: 0,
  canDrop: true, dropCooldown: 0,
  discoveredWords: {},  // { themeKey: Set([level indices]) }
  highestLevel: {},     // { themeKey: highest level index achieved }
  lastTime: 0,
  dangerWarning: false,
  popupTimer: 0
};

// Ball size based on level (scales up gradually)
// Desktop: larger balls (30-58px) for comfortable viewing
// Can easily adjust these for mobile by reducing min/max
function ballRadius(level, totalLevels) {
  const min = 30, max = 58;
  return min + (max - min) * (level / (totalLevels - 1));
}

// ===== BALL CLASS =====
class Ball {
  constructor(x, y, level, themeKey) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    const words = THEMES[themeKey].words;
    this.level = level;
    this.themeKey = themeKey;
    this.r = ballRadius(level, words.length);
    this.word = words[level].word;
    this.color = BALL_COLORS[level % BALL_COLORS.length];
    this.merging = false;
    this.mergeScale = 1;
    this.settled = false;
    this.glowAlpha = 0;
  }
}

// ===== INITIALIZATION =====
function init() {
  STATE.canvas = document.getElementById('game-canvas');
  STATE.ctx = STATE.canvas.getContext('2d');
  loadProgress();

  // Show welcome screen first
  showWelcomeScreen();

  // Welcome screen -> Start button
  document.getElementById('btn-start-game').addEventListener('click', () => {
    showThemeSelectScreen();
  });

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  // Input
  const wrapper = document.getElementById('game-wrapper');
  wrapper.addEventListener('mousemove', onMouseMove);
  wrapper.addEventListener('click', onDrop);
  wrapper.addEventListener('touchstart', onTouchStart, { passive: false });
  wrapper.addEventListener('touchmove', onTouchMove, { passive: false });
  wrapper.addEventListener('touchend', onTouchEnd, { passive: false });
  // Buttons
  document.getElementById('btn-restart').addEventListener('click', restartGame);
  document.getElementById('btn-themes').addEventListener('click', () => togglePanel('theme-panel'));
  document.getElementById('btn-collection').addEventListener('click', () => togglePanel('collection-panel'));
  document.getElementById('close-themes').addEventListener('click', () => togglePanel('theme-panel'));
  document.getElementById('close-collection').addEventListener('click', () => togglePanel('collection-panel'));
  document.getElementById('btn-play-again').addEventListener('click', restartGame);
  document.getElementById('btn-change-theme').addEventListener('click', () => {
    restartGame();
    showThemeSelectScreen();
  });
  // Panel backdrop close
  document.querySelectorAll('.panel-backdrop').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('visible'));
    });
  });

  buildThemePanel();
  buildCollectionPanel();
  generateNextBall();
  updateUI();
  STATE.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

function resizeCanvas() {
  const wrapper = document.getElementById('game-wrapper');
  const rect = wrapper.getBoundingClientRect();
  STATE.dpr = window.devicePixelRatio || 1;
  STATE.width = rect.width;
  STATE.height = rect.height;
  STATE.canvas.width = rect.width * STATE.dpr;
  STATE.canvas.height = rect.height * STATE.dpr;
  STATE.ctx.setTransform(STATE.dpr, 0, 0, STATE.dpr, 0, 0);
}

// ===== INPUT HANDLERS =====
function onMouseMove(e) {
  const rect = STATE.canvas.getBoundingClientRect();
  STATE.mouseX = e.clientX - rect.left;
  updateDropGuide();
}

function onDrop(e) {
  if (STATE.gameOver || !STATE.canDrop) return;
  const rect = STATE.canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  dropBall(x);
}

function onTouchStart(e) {
  e.preventDefault();
  const touch = e.touches[0];
  const rect = STATE.canvas.getBoundingClientRect();
  STATE.mouseX = touch.clientX - rect.left;
  updateDropGuide();
}

function onTouchMove(e) {
  e.preventDefault();
  const touch = e.touches[0];
  const rect = STATE.canvas.getBoundingClientRect();
  STATE.mouseX = touch.clientX - rect.left;
  updateDropGuide();
}

function onTouchEnd(e) {
  e.preventDefault();
  if (STATE.gameOver || !STATE.canDrop) return;
  dropBall(STATE.mouseX);
}

function updateDropGuide() {
  const guide = document.getElementById('drop-guide');
  guide.style.left = STATE.mouseX + 'px';
  guide.style.opacity = STATE.canDrop ? '0.4' : '0.1';
}

// ===== DROP BALL =====
function dropBall(x) {
  const theme = THEMES[STATE.currentTheme];
  const r = ballRadius(STATE.nextLevel, theme.words.length);
  x = Math.max(r, Math.min(STATE.width - r, x));
  const ball = new Ball(x, r + 5, STATE.nextLevel, STATE.currentTheme);
  ball.vy = 1;
  STATE.balls.push(ball);
  STATE.canDrop = false;
  STATE.dropCooldown = 500; // ms before next drop
  discoverWord(STATE.currentTheme, STATE.nextLevel);
  generateNextBall();
}

function generateNextBall() {
  const theme = THEMES[STATE.currentTheme];
  // Random level from the first few (scaled to progress)
  const maxDrop = Math.min(4, Math.max(1, (STATE.highestLevel[STATE.currentTheme] || 0)));
  STATE.nextLevel = Math.floor(Math.random() * maxDrop);
  updatePreviewBall();
}

function updatePreviewBall() {
  const theme = THEMES[STATE.currentTheme];
  const word = theme.words[STATE.nextLevel];
  const preview = document.getElementById('preview-ball');
  preview.style.background = BALL_COLORS[STATE.nextLevel % BALL_COLORS.length];
  preview.textContent = word.word;
  preview.style.fontSize = word.word.length > 10 ? '0.5rem' : word.word.length > 7 ? '0.6rem' : '0.7rem';
}

// ===== PHYSICS & GAME LOOP =====
function gameLoop(timestamp) {
  const dt = Math.min(timestamp - STATE.lastTime, 33); // cap at ~30fps worth of dt
  STATE.lastTime = timestamp;

  if (!STATE.gameOver) {
    updatePhysics(dt);
    checkMerges();
    checkGameOver(dt);

    // Drop cooldown
    if (!STATE.canDrop) {
      STATE.dropCooldown -= dt;
      if (STATE.dropCooldown <= 0) STATE.canDrop = true;
      updateDropGuide();
    }

    // Popup timer
    if (STATE.popupTimer > 0) {
      STATE.popupTimer -= dt;
      if (STATE.popupTimer <= 0) hideWordPopup();
    }
  }

  render();
  requestAnimationFrame(gameLoop);
}

function updatePhysics(dt) {
  const gravity = 0.4;
  const friction = 0.98;
  const bounce = 0.4;
  const dtFactor = dt / 16.67;

  for (let i = 0; i < STATE.balls.length; i++) {
    const b = STATE.balls[i];
    if (b.merging) continue;

    // Gravity
    b.vy += gravity * dtFactor;

    // Apply velocity
    b.x += b.vx * dtFactor;
    b.y += b.vy * dtFactor;

    // Friction
    b.vx *= friction;

    // Wall collisions
    if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * bounce; }
    if (b.x + b.r > STATE.width) { b.x = STATE.width - b.r; b.vx = -Math.abs(b.vx) * bounce; }

    // Floor
    if (b.y + b.r > STATE.height) {
      b.y = STATE.height - b.r;
      b.vy = -Math.abs(b.vy) * bounce;
      if (Math.abs(b.vy) < 0.5) b.vy = 0;
    }

    // Ball-ball collision
    for (let j = i + 1; j < STATE.balls.length; j++) {
      const b2 = STATE.balls[j];
      if (b2.merging) continue;
      resolveCollision(b, b2);
    }
  }
}

function resolveCollision(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const minDist = a.r + b.r;

  if (dist < minDist && dist > 0) {
    // Separate balls
    const overlap = (minDist - dist) / 2;
    const nx = dx / dist;
    const ny = dy / dist;
    a.x -= nx * overlap;
    a.y -= ny * overlap;
    b.x += nx * overlap;
    b.y += ny * overlap;

    // Bounce response
    const dvx = a.vx - b.vx;
    const dvy = a.vy - b.vy;
    const dvDotN = dvx * nx + dvy * ny;
    if (dvDotN > 0) {
      const restitution = 0.3;
      const massA = a.r * a.r;
      const massB = b.r * b.r;
      const totalMass = massA + massB;
      const impulseA = (2 * massB / totalMass) * dvDotN * restitution;
      const impulseB = (2 * massA / totalMass) * dvDotN * restitution;
      a.vx -= impulseA * nx;
      a.vy -= impulseA * ny;
      b.vx += impulseB * nx;
      b.vy += impulseB * ny;
    }
  }
}

// ===== MERGE LOGIC =====
function checkMerges() {
  for (let i = 0; i < STATE.balls.length; i++) {
    const a = STATE.balls[i];
    if (a.merging) continue;
    for (let j = i + 1; j < STATE.balls.length; j++) {
      const b = STATE.balls[j];
      if (b.merging) continue;
      if (a.level !== b.level || a.themeKey !== b.themeKey) continue;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < a.r + b.r) {
        mergeBalls(a, b, i, j);
        return; // One merge per frame
      }
    }
  }
}

function mergeBalls(a, b, idxA, idxB) {
  const theme = THEMES[a.themeKey];
  const nextLevel = a.level + 1;

  if (nextLevel >= theme.words.length) return; // Max level reached

  // Create particles at merge point
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  spawnMergeParticles(mx, my, a.color);

  // Remove both balls
  a.merging = true;
  b.merging = true;

  // Slight delay for visual effect
  setTimeout(() => {
    STATE.balls = STATE.balls.filter(ball => ball !== a && ball !== b);

    // Create new merged ball
    const newBall = new Ball(mx, my, nextLevel, a.themeKey);
    newBall.vx = (a.vx + b.vx) * 0.3;
    newBall.vy = Math.min(-2, (a.vy + b.vy) * 0.3);
    newBall.glowAlpha = 1;
    STATE.balls.push(newBall);

    // Score
    const points = (nextLevel + 1) * (nextLevel + 1) * 10;
    STATE.score += points;
    if (STATE.score > STATE.bestScore) STATE.bestScore = STATE.score;
    showScoreFloat(mx, my, points);

    // Track progress
    discoverWord(a.themeKey, nextLevel);
    if (!STATE.highestLevel[a.themeKey] || nextLevel > STATE.highestLevel[a.themeKey]) {
      STATE.highestLevel[a.themeKey] = nextLevel;
    }

    // Show word popup
    showWordPopup(theme.words[nextLevel], nextLevel);

    saveProgress();
    updateUI();
  }, 80);
}

function spawnMergeParticles(x, y, color) {
  const container = document.getElementById('score-popup-container');
  const rect = document.getElementById('game-wrapper').getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const p = document.createElement('div');
    p.className = 'merge-particle';
    const angle = (Math.PI * 2 / 8) * i;
    const dist = 20 + Math.random() * 30;
    const px = x + Math.cos(angle) * dist;
    const py = y + Math.sin(angle) * dist;
    p.style.left = px + 'px';
    p.style.top = py + 'px';
    p.style.background = color;
    p.style.boxShadow = `0 0 6px ${color}`;
    container.appendChild(p);
    setTimeout(() => p.remove(), 600);
  }
}

// ===== GAME OVER =====
function checkGameOver(dt) {
  const dangerY = 60;
  let inDanger = false;
  for (const b of STATE.balls) {
    if (b.merging) continue;
    if (b.y - b.r < dangerY && Math.abs(b.vy) < 1) {
      inDanger = true;
      break;
    }
  }

  const dangerLine = document.getElementById('danger-line');
  if (inDanger) {
    STATE.gameOverTimer += dt;
    dangerLine.classList.add('warning');
    STATE.dangerWarning = true;
    if (STATE.gameOverTimer > 3000) {
      triggerGameOver();
    }
  } else {
    STATE.gameOverTimer = Math.max(0, STATE.gameOverTimer - dt * 2);
    if (STATE.gameOverTimer < 100) {
      dangerLine.classList.remove('warning');
      STATE.dangerWarning = false;
    }
  }
}

function triggerGameOver() {
  STATE.gameOver = true;
  const overlay = document.getElementById('game-over-overlay');
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('visible'), 10);

  document.getElementById('final-score-value').textContent = STATE.score.toLocaleString();
  const discovered = STATE.discoveredWords[STATE.currentTheme] || new Set();
  document.getElementById('words-learned-value').textContent = discovered.size;
  const highest = STATE.highestLevel[STATE.currentTheme] || 0;
  document.getElementById('highest-word-value').textContent =
    THEMES[STATE.currentTheme].words[highest].word;
  saveProgress();
}

function restartGame() {
  STATE.balls = [];
  STATE.score = 0;
  STATE.gameOver = false;
  STATE.gameOverTimer = 0;
  STATE.canDrop = true;
  STATE.dropCooldown = 0;
  STATE.dangerWarning = false;

  const overlay = document.getElementById('game-over-overlay');
  overlay.classList.remove('visible');
  setTimeout(() => overlay.classList.add('hidden'), 500);
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('visible'));

  generateNextBall();
  updateUI();
}

// ===== RENDERING =====
function render() {
  const ctx = STATE.ctx;
  ctx.clearRect(0, 0, STATE.width, STATE.height);

  // Draw subtle grid (light theme)
  ctx.strokeStyle = 'rgba(99,102,241,0.04)';
  ctx.lineWidth = 1;
  for (let y = 0; y < STATE.height; y += 50) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(STATE.width, y); ctx.stroke();
  }

  // Draw danger zone gradient
  const dangerGrad = ctx.createLinearGradient(0, 0, 0, 65);
  dangerGrad.addColorStop(0, STATE.dangerWarning ? 'rgba(239,68,68,0.18)' : 'rgba(239,68,68,0.06)');
  dangerGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = dangerGrad;
  ctx.fillRect(0, 0, STATE.width, 65);

  // Draw balls
  for (const ball of STATE.balls) {
    drawBall(ctx, ball);
  }
}

function drawBall(ctx, ball) {
  const { x, y, r, color, word, merging, glowAlpha, level } = ball;
  const scale = merging ? 0.8 : 1;
  const drawR = r * scale;

  ctx.save();

  // Glow effect
  if (glowAlpha > 0) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 20 * glowAlpha;
    ball.glowAlpha = Math.max(0, glowAlpha - 0.02);
  }

  // Ball body - gradient
  const grad = ctx.createRadialGradient(x - drawR * 0.3, y - drawR * 0.3, drawR * 0.1, x, y, drawR);
  grad.addColorStop(0, lightenColor(color, 40));
  grad.addColorStop(0.7, color);
  grad.addColorStop(1, darkenColor(color, 30));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, drawR, 0, Math.PI * 2);
  ctx.fill();

  // Highlight
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath();
  ctx.ellipse(x - drawR * 0.2, y - drawR * 0.3, drawR * 0.4, drawR * 0.25, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;

  // Border (thicker for larger balls)
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, drawR, 0, Math.PI * 2);
  ctx.stroke();

  // Text – dynamically sized to fit inside ball
  let fontSize = Math.max(10, drawR * 0.5);
  ctx.font = `bold ${fontSize}px Inter, sans-serif`;
  // Measure and shrink if text is too wide for the ball
  const maxTextWidth = drawR * 1.7; // ~85% of diameter
  let textWidth = ctx.measureText(word).width;
  if (textWidth > maxTextWidth) {
    fontSize = fontSize * (maxTextWidth / textWidth);
    fontSize = Math.max(7, fontSize); // minimum readable size
    ctx.font = `bold ${fontSize}px Inter, sans-serif`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillText(word, x, y + 1.5);
  ctx.fillStyle = '#fff';
  ctx.fillText(word, x, y);

  // Level number (bottom of ball)
  ctx.font = `bold ${Math.max(9, drawR * 0.28)}px Inter, sans-serif`;
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillText(level + 1, x, y + drawR * 0.6);

  ctx.restore();
}

function lightenColor(hex, amount) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgb(${Math.min(255,r+amount)},${Math.min(255,g+amount)},${Math.min(255,b+amount)})`;
}

function darkenColor(hex, amount) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgb(${Math.max(0,r-amount)},${Math.max(0,g-amount)},${Math.max(0,b-amount)})`;
}

// ===== UI UPDATES =====
function updateUI() {
  document.getElementById('score-value').textContent = STATE.score.toLocaleString();
  document.getElementById('best-score-value').textContent = STATE.bestScore.toLocaleString();
  const theme = THEMES[STATE.currentTheme];
  document.getElementById('current-theme-icon').textContent = theme.icon;
  document.getElementById('current-theme-name').textContent = theme.name;
}

function showScoreFloat(x, y, points) {
  const container = document.getElementById('score-popup-container');
  const el = document.createElement('div');
  el.className = 'score-float';
  el.textContent = '+' + points;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  container.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

function showWordPopup(wordData, level) {
  const popup = document.getElementById('word-popup');
  popup.querySelector('.popup-level').textContent = `LEVEL ${level + 1}`;
  popup.querySelector('.popup-word').textContent = wordData.word;
  popup.querySelector('.popup-meaning').textContent = wordData.meaning;
  popup.querySelector('.popup-example').textContent = `"${wordData.example}"`;
  popup.classList.remove('hidden');
  setTimeout(() => popup.classList.add('visible'), 10);
  STATE.popupTimer = 2200;
}

function hideWordPopup() {
  const popup = document.getElementById('word-popup');
  popup.classList.remove('visible');
  setTimeout(() => popup.classList.add('hidden'), 400);
}

// ===== PANELS =====
function togglePanel(id) {
  const panel = document.getElementById(id);
  const isVisible = panel.classList.contains('visible');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('visible'));
  if (!isVisible) {
    panel.classList.remove('hidden');
    setTimeout(() => panel.classList.add('visible'), 10);
    if (id === 'theme-panel') buildThemePanel();
    if (id === 'collection-panel') buildCollectionPanel();
  }
}

function buildThemePanel() {
  const grid = document.getElementById('theme-list');
  grid.innerHTML = '';
  for (const [key, theme] of Object.entries(THEMES)) {
    const unlocked = STATE.bestScore >= theme.unlockScore || theme.unlockScore === 0;
    const card = document.createElement('div');
    card.className = 'theme-card' + (key === STATE.currentTheme ? ' active' : '') + (!unlocked ? ' locked' : '');
    const discovered = (STATE.discoveredWords[key] || new Set()).size;
    const total = theme.words.length;
    card.innerHTML = `
      <span class="theme-icon">${theme.icon}</span>
      <div class="theme-name">${theme.name}</div>
      <div class="theme-unlock-info">${unlocked ? discovered + '/' + total + ' words' : '🔒 Score ' + theme.unlockScore.toLocaleString() + ' to unlock'}</div>
      <div class="theme-progress-bar"><div class="theme-progress-fill" style="width:${unlocked ? (discovered/total*100) : 0}%"></div></div>
      ${!unlocked ? '<span class="lock-icon">🔒</span>' : ''}
    `;
    if (unlocked) {
      card.addEventListener('click', () => {
        STATE.currentTheme = key;
        restartGame();
        togglePanel('theme-panel');
        buildThemePanel();
      });
    }
    grid.appendChild(card);
  }
}

function buildCollectionPanel() {
  // Tabs
  const tabs = document.getElementById('collection-theme-tabs');
  const wordsDiv = document.getElementById('collection-words');
  tabs.innerHTML = '';

  let activeTab = STATE.currentTheme;

  function renderWords(themeKey) {
    activeTab = themeKey;
    wordsDiv.innerHTML = '';
    const theme = THEMES[themeKey];
    const discovered = STATE.discoveredWords[themeKey] || new Set();

    theme.words.forEach((w, idx) => {
      const isDiscovered = discovered.has(idx);
      const card = document.createElement('div');
      card.className = 'collection-word-card ' + (isDiscovered ? 'discovered' : 'locked');
      const color = BALL_COLORS[idx % BALL_COLORS.length];
      card.innerHTML = isDiscovered ? `
        <div class="word-level-badge" style="background:${color}">${idx + 1}</div>
        <div class="word-info">
          <div class="word-text">${w.word}</div>
          <div class="word-meaning-text">${w.meaning}</div>
          <div class="word-example-text">"${w.example}"</div>
        </div>
      ` : `
        <div class="word-level-badge" style="background:#333">?</div>
        <div class="word-info">
          <div class="word-locked-text">??? (Level ${idx + 1})</div>
          <div class="word-meaning-text">Merge to discover!</div>
        </div>
      `;
      wordsDiv.appendChild(card);
    });

    // Update tab active states
    tabs.querySelectorAll('.collection-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.theme === themeKey);
    });
  }

  for (const [key, theme] of Object.entries(THEMES)) {
    const unlocked = STATE.bestScore >= theme.unlockScore || theme.unlockScore === 0;
    if (!unlocked) continue;
    const tab = document.createElement('button');
    tab.className = 'collection-tab' + (key === activeTab ? ' active' : '');
    tab.dataset.theme = key;
    tab.textContent = theme.icon + ' ' + theme.name;
    tab.addEventListener('click', () => renderWords(key));
    tabs.appendChild(tab);
  }

  renderWords(activeTab);
}

// ===== PROGRESS PERSISTENCE =====
function discoverWord(themeKey, levelIdx) {
  if (!STATE.discoveredWords[themeKey]) STATE.discoveredWords[themeKey] = new Set();
  STATE.discoveredWords[themeKey].add(levelIdx);
}

function saveProgress() {
  const data = {
    bestScore: STATE.bestScore,
    discoveredWords: {},
    highestLevel: STATE.highestLevel
  };
  for (const [k, v] of Object.entries(STATE.discoveredWords)) {
    data.discoveredWords[k] = [...v];
  }
  try { localStorage.setItem('wordmerge2048', JSON.stringify(data)); } catch(e) {}
}

function loadProgress() {
  try {
    const raw = localStorage.getItem('wordmerge2048');
    if (raw) {
      const data = JSON.parse(raw);
      STATE.bestScore = data.bestScore || 0;
      STATE.highestLevel = data.highestLevel || {};
      if (data.discoveredWords) {
        for (const [k, v] of Object.entries(data.discoveredWords)) {
          STATE.discoveredWords[k] = new Set(v);
        }
      }
    }
  } catch(e) {}
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
