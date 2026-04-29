/* ── LOGO (base64 thumbnail) ── */
const LOGO_SRC = "logo.jpg";

/* ── TOPIC DATA ── */
const TOPICS = {
  "Mindset & Growth": {
    icon: "◈",
    items: [
      { title: "Ek Baar Fail Hona Zaroori Hai?", english: "Is Failing Once Necessary?", desc: "Share your biggest failure and what it genuinely taught you about yourself.", level: "Deep", time: "15 min" },
      { title: "Log Kya Sochenge — Society ka Fear", english: "Fear of What Will People Think", desc: "Have you ever stopped yourself from doing something because of what others might think? Share that moment.", level: "Relatable", time: "10 min" },
      { title: "Self-Confidence Kaise Banate Ho?", english: "How Do You Build Self-Confidence?", desc: "What is your personal approach to feel confident before something important?", level: "Practical", time: "12 min" },
      { title: "Comparison — Gift Ya Curse?", english: "Comparing Yourself to Others — Good or Bad?", desc: "When did comparison push you forward, and when did it hold you back?", level: "Relatable", time: "10 min" },
      { title: "Comfort Zone Chhodni Chahiye?", english: "Should We Always Leave Our Comfort Zone?", desc: "Not everyone who leaves their comfort zone wins. Share your honest and personal take.", level: "Deep", time: "15 min" },
      { title: "Ek Cheez Jo Aap Improve Karna Chahte Ho", english: "One Thing You Want to Improve in Yourself", desc: "What is that one habit or trait you are actively working on right now?", level: "Personal", time: "8 min" },
      { title: "Dar — Dushman Hai Ya Ustaad?", english: "Is Fear Your Enemy or Your Greatest Teacher?", desc: "Fear has stopped all of us at some point. But has it also protected or guided you? Share a real moment.", level: "Deep", time: "12 min" },
      { title: "Khushi Ka Apna Definition Kya Hai?", english: "What Is Your Personal Definition of Happiness?", desc: "Not what society says — what does happiness genuinely mean to you in everyday life?", level: "Deep", time: "12 min" },
      { title: "Akela Waqt — Enjoy Karte Ho Ya Uncomfortable?", english: "Alone Time — Do You Enjoy It or Dread It?", desc: "Being alone with your own thoughts — does it recharge you or make you restless? And why?", level: "Relatable", time: "8 min" },
      { title: "Khud Ko Galat Sabit Kiya Kabhi?", english: "A Belief You Held for Years That Turned Out to Be Wrong", desc: "Something you were completely sure about — until life showed you otherwise. What changed?", level: "Personal", time: "10 min" },
    ],
  },
  "Relationships": {
    icon: "◇",
    items: [
      { title: "Dosti Vs. Blood Relation — Kaun Zyada Important?", english: "Friendship vs. Family — Which Matters More?", desc: "The classic debate. What is your honest answer and the real reason behind it?", level: "Debate", time: "12 min" },
      { title: "Aaj Ke Zamane Mein Trust Kaisa Dikhta Hai?", english: "What Does Trust Look Like Today?", desc: "Is it harder to trust people now than it used to be? How do you personally build it?", level: "Deep", time: "15 min" },
      { title: "Online Dosti — Real Hai Ya Fake?", english: "Online Friendships — Real or Fake?", desc: "We all have online friends. Are those bonds genuinely real? Share your own story.", level: "Relatable", time: "10 min" },
      { title: "Relationship Mein Ego Ka Role", english: "How Ego Damages Relationships", desc: "Share a moment where ego created a conflict that completely didn't need to happen.", level: "Personal", time: "12 min" },
      { title: "Long Distance Dosti — Kaisi Nibhate Ho?", english: "Maintaining Long-Distance Friendships", desc: "Old friends drift apart after school or college. How do you personally keep those bonds alive?", level: "Relatable", time: "10 min" },
      { title: "Stranger Se Kya Seekha?", english: "What Did a Stranger Teach You?", desc: "A brief conversation or small moment with someone you barely knew that unexpectedly stayed with you.", level: "Story", time: "8 min" },
      { title: "Dost Ki Ek Aisi Harkat Jo Kabhi Nahi Bhulooge", english: "One Thing a Friend Did That You Will Never Forget", desc: "Could be something they did for you at the right time — or something that changed the friendship forever.", level: "Story", time: "10 min" },
      { title: "School Ka Ek Aisa Dost Jo Aaj Bhi Yaad Hai", english: "One School Friend You Still Think About", desc: "That one person from your school days you genuinely miss or whose memory still makes you smile.", level: "Warm", time: "8 min" },
    ],
  },
  "Career & Ambition": {
    icon: "△",
    items: [
      { title: "Job Vs. Business — Sahi Choice Kya Hai?", english: "Job vs. Business — What Is the Right Path?", desc: "Security vs. freedom. Where do you personally stand, and what life experience brought you there?", level: "Debate", time: "15 min" },
      { title: "Passion Follow Karna — Practical Hai Ya Nahi?", english: "Is Following Your Passion Practical?", desc: "Everyone says follow your passion — but responsibilities exist too. What do you actually think?", level: "Deep", time: "15 min" },
      { title: "Pehli Job Ka Experience", english: "Your First Job Experience", desc: "What surprised you most when you started working for the very first time?", level: "Story", time: "10 min" },
      { title: "Career Mein Luck Vs. Hard Work", english: "Is Success About Luck or Hard Work?", desc: "Be honest — how much did luck actually play a role in something good that happened in your career?", level: "Debate", time: "12 min" },
      { title: "10 Saal Baad Aap Kahan Hona Chahte Ho?", english: "Where Do You Want to Be in 10 Years?", desc: "Dream big or stay grounded — share your real 10-year vision without overthinking it.", level: "Personal", time: "8 min" },
      { title: "Rejection — LinkedIn Wali Story", english: "How You Handle Rejection", desc: "We have all been turned down for something important. What happened and how did you actually respond?", level: "Real", time: "12 min" },
      { title: "Salary Negotiate Ki Hai Kabhi?", english: "Have You Ever Negotiated Your Salary?", desc: "Did you ask for more? What happened — and if you didn't, what honestly held you back?", level: "Real", time: "10 min" },
      { title: "Corporate Job Chodna — Sahi Hai Ya Paaglapan?", english: "Leaving a Safe Job to Follow Something Else — Smart or Crazy?", desc: "Would you trade stability for something you truly love? Have you, or do you wish you had?", level: "Debate", time: "12 min" },
      { title: "Side Income — Kya Explore Kiya Aapne?", english: "Have You Explored Any Side Income?", desc: "Freelancing, content, tutoring, trading — have you tried anything beyond your main work? How did it go?", level: "Practical", time: "12 min" },
      { title: "Risk Lena — Kab Sahi Hai, Kab Galat?", english: "When Is It Right to Take a Risk?", desc: "Share one risk you took that was worth it — and one you wish you had taken sooner.", level: "Deep", time: "12 min" },
      { title: "Work-Life Balance — Reality Hai Ya Myth?", english: "Work-Life Balance — Real or Just a Myth?", desc: "Does true balance actually exist? Share your honest personal experience with trying to maintain it.", level: "Relatable", time: "10 min" },
      { title: "Future Skills — Aane Wale Saalo Mein Kya Seekhna Chahiye?", english: "What Skills Should You Build for the Future?", desc: "AI, communication, coding, design — what do you think will matter most in the next 5-10 years?", level: "Practical", time: "12 min" },
    ],
  },
  "Travel & Experiences": {
    icon: "○",
    items: [
      { title: "Aaj Tak Ka Sabse Yaadgaar Safar", english: "Your Most Memorable Journey Ever", desc: "Local or far away — what specific thing made it completely unforgettable?", level: "Story", time: "10 min" },
      { title: "Solo Travel Karna Chahiye Ya Group Mein?", english: "Solo Travel or Group Travel?", desc: "Both have their charm. Which kind of trip reveals more about who a person really is?", level: "Debate", time: "10 min" },
      { title: "Budget Travel — Tips aur Tricks", english: "How to Travel Without Spending Much", desc: "Share your best practical money-saving travel strategies that actually worked.", level: "Practical", time: "12 min" },
      { title: "Ek Jagah Jahan Aap Dobara Jana Chahte Ho", english: "A Place You Would Love to Visit Again", desc: "What was so specific and special about it that you genuinely want to return?", level: "Relatable", time: "8 min" },
      { title: "Travel Ne Zindagi Mein Kya Badla?", english: "How Has Travel Changed Your Perspective?", desc: "One trip that genuinely made you think differently about life, yourself, or other people.", level: "Deep", time: "12 min" },
    ],
  },
  "Money & Finance": {
    icon: "▷",
    items: [
      { title: "Paise Ki Sahi Value Kab Pata Chali?", english: "When Did You Truly Understand the Value of Money?", desc: "That one specific moment when money and its real meaning became clear to you.", level: "Story", time: "10 min" },
      { title: "Investing — Shuru Karna Chahiye Ya Nahi?", english: "Should Young People Start Investing Early?", desc: "Mutual funds, SIP, stocks — are you doing it? Should everyone start as early as possible?", level: "Practical", time: "12 min" },
      { title: "Paisa Vs. Khushi — Sach Kya Hai?", english: "Money vs. Happiness — What Is the Real Truth?", desc: "Old debate, fresh honesty. What do you genuinely believe about this after actually living life?", level: "Deep", time: "15 min" },
      { title: "Sabse Bada Paise Wala Galti", english: "Your Biggest Financial Mistake", desc: "We all wasted money on something we regret. Share it openly so everyone learns from it.", level: "Honest", time: "10 min" },
      { title: "Rich Aur Wealthy Mein Kya Fark Hai?", english: "What Is the Difference Between Being Rich and Being Wealthy?", desc: "High income vs. real financial security. What does actually being safe with money look like to you?", level: "Deep", time: "10 min" },
      { title: "Ghar Kharidna Vs. Rent Pe Rehna", english: "Buying a Home vs. Renting — What Makes More Sense?", desc: "India's biggest personal finance question. Where do you stand and what is your actual reasoning?", level: "Debate", time: "15 min" },
      { title: "Financial Literacy School Mein Kyun Nahi Sikhate?", english: "Why Isn't Financial Literacy Taught in School?", desc: "Taxes, budgets, investing — nobody taught us formally. How did you actually learn about managing money?", level: "Opinion", time: "12 min" },
      { title: "Paisa Aur Rishte — Kya Khulke Baat Hoti Hai?", english: "Do You Openly Discuss Money in Relationships?", desc: "With partner, friends, family — is money a taboo topic in your life? Should it be?", level: "Honest", time: "10 min" },
    ],
  },
  "Fun & Everyday Life": {
    icon: "◎",
    items: [
      { title: "Aapka Childhood Ka Sabse Funny Memory", english: "Your Funniest Childhood Memory", desc: "The one memory that still makes you genuinely laugh every time you think about it.", level: "Light", time: "8 min" },
      { title: "Web Series Ya Movie — Kaunsi Zindagi Badal Di?", english: "A Show or Movie That Actually Shifted Your Thinking", desc: "Not just entertained you — actually changed how you see something in real life.", level: "Relatable", time: "10 min" },
      { title: "India Ke Best Street Food — Rank Karo", english: "Rank India's Best Street Foods", desc: "Chaat, gol gappe, samosa, momos — the debate that has no wrong answer but everyone has strong opinions.", level: "Light", time: "8 min" },
      { title: "Social Media — Kitne Ghante Theek Hai?", english: "How Much Social Media Is Too Much?", desc: "Most of us are a little addicted. What is your genuinely honest daily usage and how do you feel about it?", level: "Honest", time: "10 min" },
      { title: "Bachhon Wali Hobby Jo Aaj Bhi Hai", english: "A Childhood Hobby You Still Secretly Enjoy", desc: "Cricket, drawing, collecting things — that inner child you keep hidden from your adult life.", level: "Light", time: "8 min" },
      { title: "Ek Memory Jo Instantly Smile De", english: "One Memory That Instantly Makes You Smile", desc: "No explanation needed. Just close your eyes and share the first joyful moment that comes to you.", level: "Warm", time: "8 min" },
      { title: "Embarrassing Memory Jo Ab Funny Lagti Hai", english: "An Embarrassing Moment You Can Now Laugh At Freely", desc: "That completely cringe-worthy moment from your past that you can finally share without any shame.", level: "Light", time: "8 min" },
      { title: "Middle Class Zindagi Ki Best Cheez", english: "The Best Thing About Growing Up Middle Class in India", desc: "Growing up middle class has its own specific magic and charm. What is the one thing you would never trade?", level: "Warm", time: "10 min" },
      { title: "India Ki Sabse Relatable Situation", english: "India's Most Universally Relatable Everyday Situation", desc: "Relatives at weddings, office politics, auto drivers — one scenario every Indian will instantly recognize.", level: "Light", time: "8 min" },
    ],
  },
  "Family & Roots": {
    icon: "▽",
    items: [
      { title: "Parents Ki Ek Baat Jo Aaj Sach Lagi", english: "One Thing Your Parents Said That Proved True", desc: "The specific advice you completely ignored as a child but now fully understand as an adult.", level: "Personal", time: "10 min" },
      { title: "Joint Family Vs. Nuclear Family", english: "Joint Family vs. Nuclear Family — Which Is Actually Better?", desc: "Both have real trade-offs. Where do you stand based on your own lived experience?", level: "Debate", time: "12 min" },
      { title: "Ghar Se Door Rahna Kaisa Lagta Hai?", english: "What Does It Feel Like to Be Away From Home?", desc: "Hostel, job, studies — the quiet loneliness and the unexpected growth that comes together.", level: "Personal", time: "10 min" },
      { title: "Aapke Bachpan Ki Ek Tradition Jo Aaj Bhi Hai", english: "A Family Tradition From Childhood You Still Follow", desc: "What specific ritual, habit or occasion from your childhood have you carried into your adult life?", level: "Warm", time: "8 min" },
      { title: "Ghar Ki Ek Aisi Cheez Jo Bahar Nahi Milti", english: "That One Comfort Only Your Home Can Give", desc: "A specific food, smell, sound or feeling that is uniquely and completely home for you.", level: "Warm", time: "8 min" },
      { title: "Papa Ya Mummy — Kisse Zyada Sikha?", english: "Who Taught You More — Your Father or Your Mother?", desc: "Not about love — about life lessons. Which parent shaped how you think and act more, and how?", level: "Personal", time: "10 min" },
    ],
  },
  "Society & India": {
    icon: "◉",
    items: [
      { title: "India 2030 — Aap Kya Expect Karte Ho?", english: "India 2030 — What Do You Honestly Expect?", desc: "Economy, technology, opportunities — how do you genuinely see India changing in the next few years?", level: "Analytical", time: "15 min" },
      { title: "Social Media Aur Mental Health", english: "Social Media and Mental Health — Is There a Real Link?", desc: "Does Instagram or YouTube actually affect our self-image, mood, or confidence? Share a real experience.", level: "Deep", time: "12 min" },
      { title: "Education System — Kya Badlna Chahiye?", english: "What Should Change in India's Education System?", desc: "Marks and rote learning vs. real skills. What did school teach you versus what it genuinely should have?", level: "Opinion", time: "15 min" },
      { title: "Gaon Vs. Sheher — Zindagi Kaisi Behtar Hai?", english: "Village vs. City Life — Which Is Actually Better?", desc: "No wrong answer here. Share honestly where you would rather build your life and the real reason why.", level: "Debate", time: "10 min" },
      { title: "AI Se Naukri Jayegi?", english: "Will AI Take Away Our Jobs?", desc: "Automation is already changing many careers. Are you worried, excited, or actively preparing — and how?", level: "Analytical", time: "12 min" },
      { title: "Algorithm Hamari Soch Banata Hai?", english: "Does the Social Media Algorithm Shape How We Think?", desc: "You see what the algorithm wants you to see. Has it ever quietly shifted your opinion on something important?", level: "Deep", time: "12 min" },
      { title: "Gig Economy — Freelancing Ka Future Kya Hai?", english: "Gig Economy — Is Freelancing the Future of Work in India?", desc: "More Indians are choosing project-based work over permanent jobs. Is this real freedom or hidden instability?", level: "Debate", time: "12 min" },
      { title: "India Mein Wealth Gap — Kya Sochte Ho?", english: "India's Wealth Gap — What Do You Actually Think About It?", desc: "A few people hold most of the wealth. Is this just the reality of capitalism, or is there something that can change?", level: "Opinion", time: "12 min" },
      { title: "Vulnerability — Kamzori Hai Ya Himmat?", english: "Is Vulnerability Weakness or a Form of Courage?", desc: "Vulnerability is often called courage. Do you agree? Share a time you were truly vulnerable with someone.", level: "Deep", time: "12 min" },
    ],
  },
};

const ALL_FLAT = Object.entries(TOPICS).flatMap(([cat, data]) =>
  data.items.map(item => ({ ...item, category: cat }))
);

/* ── HELPERS ── */
let copiedTitle = null;
let copiedTimer = null;

function setCopied(title, btn) {
  if (copiedTimer) clearTimeout(copiedTimer);
  copiedTitle = title;
  navigator.clipboard.writeText(title).catch(() => {});
  if (btn) {
    btn.textContent = "✓ Copied";
    btn.classList.add("copied");
    copiedTimer = setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("copied");
      copiedTitle = null;
    }, 2000);
  }
}

function tag(text, cls = "") {
  return `<span class="tag ${cls}">${text}</span>`;
}

function topicCardHTML(item, i = 0) {
  return `
    <div class="topic-card fin" style="animation-delay:${i * 0.04}s">
      <div class="topic-card-inner">
        <div class="topic-card-body">
          <p class="topic-card-title">${item.title}</p>
          <p class="topic-card-en">${item.english}</p>
          <p class="topic-card-desc">${item.desc}</p>
          <div class="topic-card-tags">
            ${tag(item.level)} ${tag(item.time)}
          </div>
        </div>
        <button class="copy-btn" data-title="${item.title.replace(/"/g, '&quot;')}">Copy</button>
      </div>
    </div>
  `;
}

function bindCopyBtns(container) {
  container.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => setCopied(btn.dataset.title, btn));
  });
}

/* ── SPLASH ── */
document.getElementById('splash-img').src = LOGO_SRC;
document.getElementById('nav-logo').src = LOGO_SRC;
document.getElementById('topic-count').textContent = `${ALL_FLAT.length} topics`;
document.getElementById('home-sub').textContent = `Discussion starters for your Spoken English group · ${ALL_FLAT.length} topics`;

setTimeout(() => document.getElementById('splash').classList.add('out'), 2200);
setTimeout(() => {
  document.getElementById('splash').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  initApp();
}, 2800);

/* ── TAB SWITCHING ── */
let activeTab = 'home';

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${tab}`));
  if (tab === 'browse') renderBrowse(null);
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

/* ── HOME ── */
let activeCategory = null;

function renderHomeCategories() {
  const grid = document.getElementById('home-cat-grid');
  grid.innerHTML = Object.entries(TOPICS).map(([cat, data]) => `
    <button class="cat-btn" data-cat="${cat}">
      <div class="cat-icon">${data.icon}</div>
      <div class="cat-name">${cat}</div>
      <div class="cat-count">${data.items.length} topics</div>
    </button>
  `).join('');
  grid.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      switchTab('browse');
    });
  });
}

/* ── RANDOM ── */
let spinning = false;
document.getElementById('random-btn').addEventListener('click', pickRandom);

function pickRandom() {
  if (spinning) return;
  spinning = true;
  const wrap = document.getElementById('random-card-wrap');
  let count = 0;
  const interval = setInterval(() => {
    const item = ALL_FLAT[Math.floor(Math.random() * ALL_FLAT.length)];
    wrap.innerHTML = randomCardHTML(item, count < 14);
    count++;
    if (count > 14) {
      clearInterval(interval);
      spinning = false;
      bindCopyBtns(wrap);
    }
  }, 90);
}

function randomCardHTML(item, pulsing = false) {
  return `
    <div class="random-card ${pulsing ? 'pulse' : 'fin'}">
      <p class="random-card-cat">${item.category}</p>
      <p class="random-card-title">${item.title}</p>
      <p class="random-card-en">${item.english}</p>
      <p class="random-card-desc">${item.desc}</p>
      <div class="random-card-footer">
        ${tag(item.level)} ${tag(item.time)}
        <button class="copy-btn" data-title="${item.title.replace(/"/g, '&quot;')}">Copy</button>
      </div>
    </div>
  `;
}

/* ── AI BANNER ── */
document.getElementById('ai-banner').addEventListener('click', () => switchTab('ai'));

/* ── BROWSE ── */
function renderBrowse(cat) {
  activeCategory = cat;
  const inner = document.getElementById('browse-inner');
  if (!cat) {
    inner.innerHTML = `
      <div class="fin">
        <h1 class="page-title">All topics</h1>
        <p class="page-sub">${ALL_FLAT.length} topics across ${Object.keys(TOPICS).length} categories</p>
        <div class="cat-grid" id="browse-cat-grid"></div>
      </div>
    `;
    const grid = document.getElementById('browse-cat-grid');
    grid.innerHTML = Object.entries(TOPICS).map(([c, data]) => `
      <button class="cat-btn" data-cat="${c}">
        <div class="cat-icon">${data.icon}</div>
        <div class="cat-name">${c}</div>
        <div class="cat-count">${data.items.length} topics</div>
      </button>
    `).join('');
    grid.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', () => renderBrowse(btn.dataset.cat));
    });
  } else {
    const data = TOPICS[cat];
    inner.innerHTML = `
      <div class="fin">
        <button class="back-btn" id="browse-back">← Back</button>
        <p class="browse-cat-label">${data.icon} ${cat}</p>
        <h2 class="browse-cat-title">${cat}</h2>
        <div class="topic-cards-list">
          ${data.items.map((item, i) => topicCardHTML(item, i)).join('')}
        </div>
      </div>
    `;
    document.getElementById('browse-back').addEventListener('click', () => renderBrowse(null));
    bindCopyBtns(inner);
  }
}

/* ── AI TAB ── */
const QUICK_PROMPTS = [
  "Naye log hain, easy aur comfortable topic chahiye",
  "Fun aur light topic do jisme sab participate karein",
  "Deep discussion ke liye best topic kaunsa hai?",
  "How do I start a discussion in my group?",
  "Kaunsi category mein sabse zyada topics hain?",
  "Society aur India ke future pe koi topic do",
];

const SYSTEM_PROMPT = `You are a smart, friendly AI assistant built into "SpeakUp" — a topic discovery app for a Spoken English coaching group in India. The group meets daily and needs good discussion topics.

You have two abilities:
1. SUGGEST TOPICS from the database (or create new ones if needed)
2. ANSWER QUESTIONS conversationally — about the app, about how to run discussions, about English speaking tips, about any topic in the database, etc.

RESPONSE FORMAT — always respond in this exact JSON structure (no markdown, no backticks):
{
  "type": "suggest" | "answer" | "both",
  "text": "Your conversational reply in warm Hinglish or English. Always fill this.",
  "suggestions": []
}

Each suggestion object:
{ "title": "exact title", "english": "English subtitle", "desc": "prompt", "level": "...", "time": "...", "category": "...", "isNew": false, "reason": "1-line Hinglish reason" }

WHEN TO USE EACH TYPE:
- type "suggest": user asks for a topic, recommendation, or says something like "topic chahiye", "suggest karo", "give me a topic for today"
- type "answer": user asks a question about how to run discussions, English tips, app info, etc.
- type "both": user asks a question AND wants topic ideas together

BEHAVIOR RULES:
- Always be warm, helpful, Hinglish-friendly
- For topic suggestions: PREFER exact titles from the known categories (Mindset & Growth, Relationships, Career & Ambition, Travel & Experiences, Money & Finance, Fun & Everyday Life, Family & Roots, Society & India). If nothing fits, CREATE a new topic (mark isNew: true).
- Keep "text" conversational and friendly — never robotic
- suggestions array must be [] (empty array) when type is "answer"
- isNew = true ONLY for topics you invent fresh.`;

let chatHistory = [];

const chatMessages = document.getElementById('chat-messages');
const chatEnd = document.getElementById('chat-end');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-chat');
const aiEmpty = document.getElementById('ai-empty');

// Render quick prompts
document.getElementById('quick-prompts').innerHTML = QUICK_PROMPTS.map(q => `
  <button class="quick-btn" data-q="${q.replace(/"/g,'&quot;')}">
    <span class="quick-arrow">→</span>
    <span>${q}</span>
  </button>
`).join('');

document.getElementById('quick-prompts').querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    chatInput.value = btn.dataset.q;
    chatInput.focus();
    sendBtn.disabled = false;
  });
});

chatInput.addEventListener('input', () => {
  sendBtn.disabled = !chatInput.value.trim();
});

chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});

sendBtn.addEventListener('click', sendMessage);
clearBtn.addEventListener('click', () => {
  chatHistory = [];
  chatMessages.innerHTML = '';
  aiEmpty.style.display = 'block';
  clearBtn.style.display = 'none';
  chatInput.focus();
});

function scrollToEnd() {
  chatEnd.scrollIntoView({ behavior: 'smooth' });
}

function appendUserMsg(text) {
  const div = document.createElement('div');
  div.className = 'msg-wrap user fin';
  div.innerHTML = `<div class="user-bubble">${text.replace(/\n/g,'<br>')}</div>`;
  chatMessages.appendChild(div);
  scrollToEnd();
}

function appendThinking() {
  const div = document.createElement('div');
  div.id = 'thinking';
  div.className = 'thinking-wrap fin';
  div.innerHTML = `
    <div class="think-dot" style="animation-delay:0s"></div>
    <div class="think-dot" style="animation-delay:0.18s"></div>
    <div class="think-dot" style="animation-delay:0.36s"></div>
    <span class="think-label">thinking…</span>
  `;
  chatMessages.appendChild(div);
  scrollToEnd();
}

function removeThinking() {
  const t = document.getElementById('thinking');
  if (t) t.remove();
}

function appendAIMsg(parsed) {
  const hasSugg = parsed.suggestions && parsed.suggestions.length > 0;
  const div = document.createElement('div');
  div.className = 'msg-wrap ai fin';

  const textLines = (parsed.text || '').split('\n').map(l =>
    l.trim() === '' ? '<br>' : `<p class="ai-text-line">${l}</p>`
  ).join('');

  let suggHTML = '';
  if (hasSugg) {
    suggHTML = `<div class="ai-suggestions">` +
      parsed.suggestions.map((s, j) => `
        <div class="ai-sugg-card fin" style="animation-delay:${j * 0.07}s">
          <div class="ai-sugg-inner">
            <div class="ai-sugg-body">
              <div class="ai-sugg-tags">
                ${s.isNew ? tag('NEW', 'new') : ''}
                ${s.level ? tag(s.level) : ''}
                ${s.time ? tag(s.time) : ''}
                ${s.category ? tag(s.category, 'muted') : ''}
              </div>
              <p class="ai-sugg-title">${s.title || ''}</p>
              ${s.english ? `<p class="ai-sugg-en">${s.english}</p>` : ''}
              ${s.reason ? `<p class="ai-sugg-reason"><span class="ai-sugg-reason-arrow">↳</span><span>${s.reason}</span></p>` : ''}
              ${s.desc ? `<p class="ai-sugg-desc">${s.desc}</p>` : ''}
            </div>
            <button class="copy-btn" data-title="${(s.title||'').replace(/"/g,'&quot;')}">Copy</button>
          </div>
        </div>
      `).join('') +
    `</div>`;
  }

  div.innerHTML = `
    <div class="ai-reply">
      ${parsed.text ? `
        <div class="ai-text-bubble ${hasSugg ? 'has-suggestions' : ''}">
          <p class="ai-label">AI</p>
          ${textLines}
        </div>
      ` : ''}
      ${suggHTML}
    </div>
  `;

  chatMessages.appendChild(div);
  bindCopyBtns(div);
  scrollToEnd();
}

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text || sendBtn.disabled) return;

  aiEmpty.style.display = 'none';
  clearBtn.style.display = 'block';

  appendUserMsg(text);
  chatInput.value = '';
  sendBtn.disabled = true;

  const apiHistory = chatHistory.map(m => ({
    role: m.role,
    content: m.role === 'assistant' ? (m.parsed?.text || '') : m.content,
  }));
  apiHistory.push({ role: 'user', content: text });

  chatHistory.push({ role: 'user', content: text });

  appendThinking();

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1400,
        system: SYSTEM_PROMPT,
        messages: apiHistory,
      }),
    });

    const data = await res.json();
    const raw = (data.content || []).map(c => c.text || '').join('').trim();

    let parsed = null;
    try { parsed = JSON.parse(raw); } catch {
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) try { parsed = JSON.parse(m[0]); } catch { parsed = null; }
    }
    if (!parsed || !parsed.text) {
      parsed = { type: 'answer', text: raw || 'Kuch issue aaya, please try again.', suggestions: [] };
    }
    if (!parsed.suggestions) parsed.suggestions = [];

    removeThinking();
    appendAIMsg(parsed);
    chatHistory.push({ role: 'assistant', parsed });

  } catch {
    removeThinking();
    appendAIMsg({ type: 'answer', text: 'Network issue aa gaya. Please ek baar phir try karo.', suggestions: [] });
  }

  chatInput.focus();
}

/* ── INIT ── */
function initApp() {
  renderHomeCategories();
  renderBrowse(null);
}
