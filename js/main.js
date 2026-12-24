// ============================================================
// MAIN — module data, rendering, navigation, progress
// ============================================================

const MODULES = {
  1: {
    title: "What is the Cloud?",
    analogy: "You're hungry. Cooking yourself means buying groceries, owning a stove, cooking, and washing dishes. Ordering takeout means tapping your phone and waiting for food. <b>The cloud is someone else's kitchen</b> — you don't buy servers or fix machines, you rent theirs.",
    diagram: `
      <svg width="640" height="180" viewBox="0 0 640 180" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="30" width="270" height="120" rx="12" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
        <text x="155" y="60" text-anchor="middle" font-weight="bold" font-size="14">🍳 Cook yourself (on-prem)</text>
        <text x="155" y="95" text-anchor="middle" font-size="13">Buy → chop → cook → wash</text>
        <text x="155" y="120" text-anchor="middle" font-size="13" fill="#6366f1">You do everything</text>
        <rect x="350" y="30" width="270" height="120" rx="12" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>
        <text x="485" y="60" text-anchor="middle" font-weight="bold" font-size="14">📱 Order takeout (cloud)</text>
        <text x="485" y="95" text-anchor="middle" font-size="13">Open app → order → wait → eat</text>
        <text x="485" y="120" text-anchor="middle" font-size="13" fill="#22c55e">You only do the last step</text>
      </svg>`,
    interaction: "drag-sort",
    interactionData: {
      items: ["Buy groceries", "Own a stove", "Tap phone", "Food arrives", "Wash dishes"],
      zones: ["Cook yourself", "Order takeout"],
      correct: {
        "Buy groceries": "Cook yourself",
        "Own a stove": "Cook yourself",
        "Wash dishes": "Cook yourself",
        "Tap phone": "Order takeout",
        "Food arrives": "Order takeout"
      }
    },
    quiz: [
      {
        q: "Xiaoming wants to build a website but has no server. What should he do?",
        options: ["Build a server himself", "Rent a cloud server", "Give up"],
        answer: 1,
        hint: "remember the takeout analogy — you don't need your own kitchen."
      }
    ]
  },

  2: {
    title: "Service Models: IaaS / PaaS / SaaS",
    analogy: "Think of pizza in four ways. <b>On-prem</b> = make it from flour. <b>IaaS</b> = buy a pre-made pizza and bake it at home. <b>PaaS</b> = call for delivery — you just eat. <b>SaaS</b> = eat at a restaurant — you only order and eat.",
    diagram: `
      <svg width="640" height="150" viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="40" width="140" height="70" rx="8" fill="#fee2e2" stroke="#ef4444"/>
        <text x="90" y="70" text-anchor="middle" font-size="13" font-weight="bold">On-prem</text>
        <text x="90" y="92" text-anchor="middle" font-size="12">🍕 from flour</text>
        <rect x="175" y="40" width="140" height="70" rx="8" fill="#ffedd5" stroke="#f97316"/>
        <text x="245" y="70" text-anchor="middle" font-size="13" font-weight="bold">IaaS</text>
        <text x="245" y="92" text-anchor="middle" font-size="12">🔥 bake it</text>
        <rect x="330" y="40" width="140" height="70" rx="8" fill="#dbeafe" stroke="#3b82f6"/>
        <text x="400" y="70" text-anchor="middle" font-size="13" font-weight="bold">PaaS</text>
        <text x="400" y="92" text-anchor="middle" font-size="12">🍽️ delivery</text>
        <rect x="485" y="40" width="140" height="70" rx="8" fill="#dcfce7" stroke="#22c55e"/>
        <text x="555" y="70" text-anchor="middle" font-size="13" font-weight="bold">SaaS</text>
        <text x="555" y="92" text-anchor="middle" font-size="12">📞 just order</text>
        <text x="320" y="135" text-anchor="middle" font-size="12" fill="#6b7280">← You manage more          Cloud provider manages more →</text>
      </svg>`,
    interaction: "drag-sort",
    interactionData: {
      items: ["AWS EC2", "Gmail", "Google App Engine", "Your own rack server"],
      zones: ["IaaS", "PaaS", "SaaS", "On-prem"],
      correct: {
        "AWS EC2": "IaaS",
        "Google App Engine": "PaaS",
        "Gmail": "SaaS",
        "Your own rack server": "On-prem"
      }
    },
    quiz: [
      {
        q: "You send an email with Gmail. Which model is this?",
        options: ["IaaS", "PaaS", "SaaS", "On-prem"],
        answer: 2,
        hint: "you only 'order and eat' — you don't manage the email server."
      }
    ]
  },

  3: {
    title: "Deployment Models",
    analogy: "Throwing a party. <b>Public cloud</b> = park party, anyone can come. <b>Private cloud</b> = home party, invited friends only. <b>Hybrid</b> = part at home, part in the park. <b>Community</b> = several neighbors throw one together, only for the neighborhood.",
    diagram: `
      <svg width="640" height="150" viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="35" width="140" height="80" rx="8" fill="#dbeafe" stroke="#3b82f6"/>
        <text x="90" y="62" text-anchor="middle" font-size="13" font-weight="bold">Public</text>
        <text x="90" y="82" text-anchor="middle" font-size="12">🏞️ park party</text>
        <text x="90" y="100" text-anchor="middle" font-size="11">anyone</text>
        <rect x="175" y="35" width="140" height="80" rx="8" fill="#fee2e2" stroke="#ef4444"/>
        <text x="245" y="62" text-anchor="middle" font-size="13" font-weight="bold">Private</text>
        <text x="245" y="82" text-anchor="middle" font-size="12">🏠 home party</text>
        <text x="245" y="100" text-anchor="middle" font-size="11">invited only</text>
        <rect x="330" y="35" width="140" height="80" rx="8" fill="#fef3c7" stroke="#eab308"/>
        <text x="400" y="62" text-anchor="middle" font-size="13" font-weight="bold">Hybrid</text>
        <text x="400" y="82" text-anchor="middle" font-size="12">🏠+🏞️ both</text>
        <text x="400" y="100" text-anchor="middle" font-size="11">mix of both</text>
        <rect x="485" y="35" width="140" height="80" rx="8" fill="#dcfce7" stroke="#22c55e"/>
        <text x="555" y="62" text-anchor="middle" font-size="13" font-weight="bold">Community</text>
        <text x="555" y="82" text-anchor="middle" font-size="12">🏘️ neighbors</text>
        <text x="555" y="100" text-anchor="middle" font-size="11">shared by group</text>
      </svg>`,
    interaction: "drag-sort",
    interactionData: {
      items: [
        "A startup uses AWS public region",
        "A bank keeps servers in its own building",
        "A hospital uses both on-site and AWS",
        "Three schools share one private cloud"
      ],
      zones: ["Public", "Private", "Hybrid", "Community"],
      correct: {
        "A startup uses AWS public region": "Public",
        "A bank keeps servers in its own building": "Private",
        "A hospital uses both on-site and AWS": "Hybrid",
        "Three schools share one private cloud": "Community"
      }
    },
    quiz: [
      {
        q: "A company uses its own data center AND AWS. Which deployment model?",
        options: ["Public", "Private", "Hybrid", "Community"],
        answer: 2,
        hint: "the party is split between two places."
      }
    ]
  },

  4: {
    title: "AWS Global Infrastructure",
    analogy: "Think of a bank. A <b>Region</b> is a city (Tokyo, Shanghai). An <b>Availability Zone</b> is a branch in that city. An <b>Edge Location</b> is an ATM at your neighborhood gate. A Region has at least 3 AZs, connected by high-speed fiber. If one branch loses power, the others keep serving customers.",
    diagram: `
      <svg width="640" height="230" viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="600" height="130" rx="12" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
        <text x="320" y="45" text-anchor="middle" font-weight="bold" font-size="14">Region (city: Tokyo)</text>
        <rect x="50" y="60" width="160" height="70" rx="8" fill="#fff" stroke="#6366f1"/>
        <text x="130" y="88" text-anchor="middle" font-size="13" font-weight="bold">AZ-a</text>
        <text x="130" y="108" text-anchor="middle" font-size="11">branch 1</text>
        <rect x="240" y="60" width="160" height="70" rx="8" fill="#fff" stroke="#6366f1"/>
        <text x="320" y="88" text-anchor="middle" font-size="13" font-weight="bold">AZ-b</text>
        <text x="320" y="108" text-anchor="middle" font-size="11">branch 2</text>
        <rect x="430" y="60" width="160" height="70" rx="8" fill="#fff" stroke="#6366f1"/>
        <text x="510" y="88" text-anchor="middle" font-size="13" font-weight="bold">AZ-c</text>
        <text x="510" y="108" text-anchor="middle" font-size="11">branch 3</text>
        <line x1="210" y1="95" x2="240" y2="95" stroke="#6366f1" stroke-width="2" stroke-dasharray="4"/>
        <line x1="400" y1="95" x2="430" y2="95" stroke="#6366f1" stroke-width="2" stroke-dasharray="4"/>
        <text x="320" y="175" text-anchor="middle" font-size="12" fill="#6b7280">↓ Edge Locations (ATMs): Sydney, Singapore, Frankfurt…</text>
      </svg>`,
    interaction: "failure-sim",
    quiz: [
      {
        q: "Why put servers in multiple Availability Zones?",
        options: ["It's cheaper", "If one fails, another takes over", "It looks nicer"],
        answer: 1,
        hint: "think about a city with multiple bank branches."
      }
    ]
  },

  5: {
    title: "EC2 Launch Components",
    analogy: "You're opening a small shop. You need: a <b>decoration template</b> (AMI — what OS/software), a <b>shop size</b> (instance type — CPU/memory), a <b>door key</b> (key pair — lock + private key), a <b>doorman</b> (security group — who can enter), and a <b>street</b> (VPC — which network).",
    diagram: `
      <svg width="640" height="200" viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="200" y="20" width="240" height="160" rx="12" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
        <text x="320" y="50" text-anchor="middle" font-weight="bold" font-size="14">🏪 Your EC2 Shop</text>
        <text x="320" y="80" text-anchor="middle" font-size="12">📐 AMI (template)</text>
        <text x="320" y="105" text-anchor="middle" font-size="12">📏 Instance Type (size)</text>
        <text x="320" y="130" text-anchor="middle" font-size="12">🔑 Key Pair (door key)</text>
        <text x="320" y="155" text-anchor="middle" font-size="12">🛡️ Security Group (doorman)</text>
        <text x="320" y="175" text-anchor="middle" font-size="12">🛣️ VPC (street)</text>
      </svg>`,
    interaction: "jigsaw",
    quiz: [
      {
        q: "A security group rule allows HTTPS from any IP. What does the doorman do?",
        options: ["Only let delivery in", "Let the public see the storefront", "Let nobody in"],
        answer: 1,
        hint: "HTTPS is for public web visitors."
      }
    ]
  },

  6: {
    title: "EC2 Pricing & AMI",
    analogy: "Pricing is like getting around town. <b>On-Demand</b> = taxi on call, billed by the minute. <b>Reserved</b> = monthly car rental, cheaper but pay upfront. <b>Spot</b> = carpool, cheap but can be cancelled. And an <b>AMI</b> is a house blueprint — the same blueprint builds many identical houses.",
    diagram: `
      <svg width="640" height="170" viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="30" width="190" height="100" rx="8" fill="#dbeafe" stroke="#3b82f6"/>
        <text x="115" y="58" text-anchor="middle" font-size="13" font-weight="bold">🚕 On-Demand</text>
        <text x="115" y="82" text-anchor="middle" font-size="12">Taxi on call</text>
        <text x="115" y="102" text-anchor="middle" font-size="11">pay per minute</text>
        <rect x="225" y="30" width="190" height="100" rx="8" fill="#fef3c7" stroke="#eab308"/>
        <text x="320" y="58" text-anchor="middle" font-size="13" font-weight="bold">📅 Reserved</text>
        <text x="320" y="82" text-anchor="middle" font-size="12">Monthly rental</text>
        <text x="320" y="102" text-anchor="middle" font-size="11">cheaper, pay upfront</text>
        <rect x="430" y="30" width="190" height="100" rx="8" fill="#dcfce7" stroke="#22c55e"/>
        <text x="525" y="58" text-anchor="middle" font-size="13" font-weight="bold">🚗 Spot</text>
        <text x="525" y="82" text-anchor="middle" font-size="12">Carpool</text>
        <text x="525" y="102" text-anchor="middle" font-size="11">cheap, can be cancelled</text>
        <text x="320" y="155" text-anchor="middle" font-size="12" fill="#6b7280">AMI = blueprint · EC2 = the house built from it</text>
      </svg>`,
    interaction: "math",
    interactionData: {
      prompt: "An On-Demand machine costs $0.96/hour. Three years (26,280 hours) = $25,228. A 3-year Reserved Instance prepaid costs $9,224. How much do you save? (enter a number)",
      answer: 16004,
      tolerance: 100,
      unit: "USD"
    },
    quiz: [
      {
        q: "Which pricing model is cheapest but can be interrupted?",
        options: ["On-Demand", "Reserved", "Spot"],
        answer: 2,
        hint: "like a carpool that might get cancelled."
      }
    ]
  }
};

// --- Module rendering ---
let currentModule = 1;
const completedModules = new Set(JSON.parse(localStorage.getItem("awsWorkbookDone") || "[]"));

function renderModule(id) {
  currentModule = id;
  const m = MODULES[id];
  const container = document.getElementById("moduleContainer");

  container.innerHTML = `
    <section class="module-card">
      <h2>${m.title}</h2>
      <div class="analogy-box">
        <span class="badge">🧒 Analogy</span>
        <p>${m.analogy}</p>
      </div>
      <div class="diagram-box">${m.diagram}</div>
      <div id="interactionArea"></div>
      <div id="quizArea"></div>
    </section>
  `;

  // Render interaction by type
  if (m.interaction === "drag-sort") renderDragSort(m.interactionData);
  else if (m.interaction === "failure-sim") renderFailureSim();
  else if (m.interaction === "jigsaw") renderJigsaw();
  else if (m.interaction === "math") renderMath(m.interactionData);

  renderQuiz(m.quiz, id);
  updateNav();
}

// --- Math interaction (Module 6) ---
function renderMath(data) {
  const area = document.getElementById("interactionArea");
  area.innerHTML = `
    <div class="analogy-box">
      <span class="badge">🧮 Math</span>
      <p>${data.prompt}</p>
    </div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input type="number" id="mathInput" placeholder="Your answer" style="padding:10px;border-radius:8px;border:2px solid #d1d5db;font-size:1rem;width:160px">
      <button class="action-btn" id="checkMath">Check</button>
    </div>
    <p class="sim-result" id="mathResult"></p>
  `;
  document.getElementById("checkMath").onclick = () => {
    const val = Number(document.getElementById("mathInput").value);
    const r = document.getElementById("mathResult");
    if (Math.abs(val - data.answer) <= data.tolerance) {
      r.textContent = `✅ Correct! You save about $${data.answer} (${data.unit}).`;
      r.style.color = "var(--success)";
      markModuleComplete(currentModule);
    } else {
      r.textContent = "❌ Not quite. Hint: subtract the two numbers.";
      r.style.color = "var(--fail)";
    }
  };
}

// --- Progress / completion ---
function markModuleComplete(id) {
  completedModules.add(Number(id));
  localStorage.setItem("awsWorkbookDone", JSON.stringify([...completedModules]));
  updateNav();
  updateProgress();
}

function updateProgress() {
  document.getElementById("progressText").textContent =
    `${completedModules.size} / 6`;
}

function updateNav() {
  document.querySelectorAll(".module-nav button").forEach(btn => {
    const id = Number(btn.dataset.module);
    btn.classList.toggle("active", id === currentModule);
    btn.classList.toggle("completed", completedModules.has(id));
  });
}

// --- Init ---
document.querySelectorAll(".module-nav button").forEach(btn => {
  btn.addEventListener("click", () => renderModule(Number(btn.dataset.module)));
});

renderModule(1);
updateProgress();
