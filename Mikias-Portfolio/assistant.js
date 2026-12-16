const facts = [
  [
    'hello hi hey introduction yourself background about',
    "Hi! I'm Miki's AI representative. I'm studying Computer Information Technology at Minnesota State University, Mankato. My professional interests include data analytics, data engineering, AI and IT. Feel free to ask me about my experience, education or projects!"
  ],
  [
    'education graduation graduate degree college university gpa major minor coursework',
    "I'm pursuing a bachelor's degree in Computer Information Technology at Minnesota State University, Mankato, with a minor in Business and a GPA of 3.56/4.00. I expect to graduate in December 2027."
  ],
  [
    'experience work employment internship pharmacures inventory dashboard reporting',
    "I worked as an IT and Data Operations Intern at Pharmacures Inc. from May to September 2025. I analyzed operational datasets using Python, SQL and Excel, developed inventory dashboards, automated recurring reports and performed data validation."
  ],
  [
    'support help desk piccola networking troubleshooting hardware',
    "I worked as a Technical Support Specialist at Piccola Tech from May 2024 to May 2025, where I resolved hardware, software and network issues. I also worked as an IT Help Desk Technician at Minnesota State University, Mankato, from August 2023 to May 2024."
  ],
  [
    'ai artificial intelligence outamation ocr document pipeline externship',
    "During my AI Document Insights externship at Outamation in Fall 2024, I developed an end-to-end Python and OCR data pipeline to extract, clean and organize information from unstructured documents."
  ],
  [
    'nba basketball thunder sports shots analytics project pandas',
    "One of my technical projects involved analyzing 639,696 basketball shot records for an Oklahoma City Thunder analytics project. I used Python and Pandas to explore shooting efficiency, shot classifications and player performance. I also evaluated potential model generalization risks."
  ],
  [
    'ctf cybersecurity security platform project authentication scoring',
    "I developed a full-stack cybersecurity training platform featuring user authentication, live scoring and a relational SQL database to manage users, challenges and competition results."
  ],
  [
    'skills python sql power bi excel programming tools cloud azure aws languages technical',
    "My technical skills include Python, SQL, PL/SQL, JavaScript, C++, HTML/CSS, Bash and PowerShell. For data analytics, I work with Pandas, Power BI, Excel, ETL, data cleaning and statistical analysis. I also have experience with AWS, Microsoft Azure, Linux, Windows Server, Kali Linux, networking and Git."
  ],
  [
    'certifications certificate cisco honors alpha lambda delta soccer leadership',
    "I earned a Cisco Networking Academy Networking Basics badge. My additional training includes cloud computing, virtual machine provisioning, server deployment and Cisco Unified Communications Fundamentals. I'm also a member of the Alpha Lambda Delta Honor Society and the MNSU Men's Soccer Club."
  ],
  [
    'contact email phone linkedin github resume résumé cv',
    "You can reach me at mikiasayenew.derese@mnsu.edu or 507-351-2057. You can also connect with me on LinkedIn, explore my GitHub projects or download my résumé using the links below."
  ],
  [
    'available availability hiring roles career job interests start opportunities',
    "I'm interested in internship and entry-level opportunities, particularly in data analytics, data engineering, AI and IT. My expected graduation date is December 2027. Please contact me directly to discuss availability and employment eligibility."
  ],
  [
    'hire candidate strengths qualified why value',
    "I bring a combination of technical knowledge, hands-on experience and analytical problem-solving skills. My background includes data processing, database development, IT infrastructure and technical support. I enjoy learning new technologies and applying them to real-world problems."
  ],
  [
    'passion motivation goals future career',
    "My professional interests are data analytics, data engineering, AI and information technology. I want to continue developing my technical skills and contribute to meaningful, data-driven solutions."
  ],
  [
    'thank thanks appreciate',
    "You're welcome! Feel free to ask me anything else about my professional background or projects."
  ]
];

const panel = document.querySelector('#assistant-panel');
const toggle = document.querySelector('#assistant-toggle');
const log = document.querySelector('#assistant-log');
const input = document.querySelector('#assistant-input');
const form = document.querySelector('#assistant-form');
const send = form.querySelector('button');
const mode = document.querySelector('#assistant-mode');

// Update assistant branding
toggle.textContent = '✦ Ask Mikias AI';

const title = panel.querySelector('.chat-header strong');

if (title) {
  title.textContent = 'Ask Mikias AI';
}

mode.textContent = 'My digital AI representative';

const welcome = log.querySelector('.chat-message.bot');

if (welcome) {
  welcome.textContent =
    "Hi! I'm Mikias's AI representative. I speak in his voice using his résumé and professional background. Ask me about my experience, skills, education or projects!";
}

const hero = document.querySelector('#ask-hero');

if (hero) {
  hero.textContent = 'Ask Mikias AI ✦';
}

const note = panel.querySelector('.chat-note');

if (note) {
  note.textContent =
    'You are chatting with an AI representative, not Mikias personally. Answers are based on verified portfolio information. Please do not enter sensitive details.';
}

// Display chat messages
function message(value, who) {
  const el = document.createElement('div');
  el.className = 'chat-message ' + who;
  el.textContent = value;
  log.append(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

// Free résumé-based fallback
function localAnswer(q) {
  const words = [
    ...new Set(q.toLowerCase().match(/[a-z0-9]+/g) || [])
  ];

  const ranked = facts
    .map(([keys, answer]) => ({
      answer,
      score: words.filter(
        word => keys.split(' ').includes(word)
      ).length
    }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length) {
    return "I don't have enough verified information to answer that accurately. You can ask me about my education, technical skills, experience or projects. For anything more specific, feel free to contact me directly.";
  }

  return ranked
    .slice(
      0,
      ranked[1] && ranked[1].score === ranked[0].score
        ? 2
        : 1
    )
    .map(item => item.answer)
    .join('\n\n');
}

// Open and close assistant
function openChat() {
  panel.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  input.focus();
}

function closeChat() {
  panel.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.focus();
}

toggle.onclick = () =>
  panel.hidden ? openChat() : closeChat();

document.querySelector('#assistant-close').onclick =
  closeChat;

if (hero) {
  hero.onclick = openChat;
}

panel.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeChat();
  }
});

// Hybrid AI functionality
let busy = false;

async function ask(q) {
  q = String(q).trim().slice(0, 400);

  if (busy || !q) return;

  busy = true;
  send.disabled = true;

  message(q, 'user');
  input.value = '';

  const pending = message('Thinking…', 'bot');

  let answer;

  try {
    if (location.protocol === 'file:') {
      throw new Error('Local preview');
    }

    const response = await fetch(
      '/.netlify/functions/ask',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          question: q
        }),
        signal: AbortSignal.timeout(15000)
      }
    );

    if (!response.ok) {
      throw new Error('AI unavailable');
    }

    const data = await response.json();

    if (
      typeof data.answer !== 'string' ||
      !data.answer.trim()
    ) {
      throw new Error('Invalid response');
    }

    answer = data.answer;

    mode.textContent =
      'Live AI · My digital representative';

  } catch {
    answer = localAnswer(q);

    mode.textContent =
      'Résumé-based assistant · Offline mode';

  } finally {
    pending.textContent = answer;
    log.scrollTop = log.scrollHeight;
    busy = false;
    send.disabled = false;
  }
}

// Submit questions
form.onsubmit = event => {
  event.preventDefault();
  ask(input.value);
};

// Suggested recruiter questions
const prompts = [
  'What are your technical skills?',
  'Tell me about your basketball project',
  'What is your work experience?',
  'When do you graduate?'
];

document.querySelectorAll('[data-question]')
  .forEach((button, index) => {
    if (prompts[index]) {
      button.dataset.question = prompts[index];
    }

    button.onclick = () =>
      ask(button.dataset.question);
  });
