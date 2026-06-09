/**
 * Tesla AI Chatbot — Rule-based knowledge engine
 * Covers: Models, Pricing, Range, Performance, Autopilot,
 *         Charging, Safety, Services, Comparisons, and more.
 */

// ── Knowledge Base ──────────────────────────────────────────────────────────
const TESLA_KB = {
  // ── Model data ─────────────────────────────────────────────────────────
  models: {
    "Model S": {
      tagline: "The pinnacle of performance and luxury.",
      range: "396 miles (EPA est.)",
      acceleration: "1.99 seconds 0–60 mph* (Plaid)",
      topSpeed: "200 mph (Plaid)",
      power: "1,020 hp (Plaid tri-motor)",
      seating: "5 adults",
      storage: "28 cu ft / 230 L",
      price: "$74,990 (base) — $89,990 (Plaid)",
      warranty: "4 years / 50,000 miles; Battery 8 years / 150,000 miles",
      chargingSpeed: "Up to 250 kW (V3 Supercharger) — adds up to 163 mi in 15 min",
      highlights: [
        "17\" cinematic touchscreen",
        "22-speaker audio system",
        "Full Self-Driving (FSD) hardware",
        "Yoke or round steering wheel option",
        "Tri-motor all-wheel drive (Plaid)"
      ]
    },
    "Model 3": {
      tagline: "The most popular electric car in the world.",
      range: "358 miles (EPA est., Long Range AWD)",
      acceleration: "3.1 seconds 0–60 mph (AWD)",
      topSpeed: "145 mph",
      power: "Dual motor AWD",
      seating: "5 adults",
      storage: "15 cu ft",
      price: "$38,990 (Standard RWD) — $50,990 (Long Range AWD)",
      warranty: "4 years / 50,000 miles; Battery 8 years / 120,000 miles",
      chargingSpeed: "Up to 250 kW — adds up to 174 mi in 15 min",
      highlights: [
        "15.4\" center touchscreen",
        "Over-the-air software updates",
        "Autopilot standard",
        "HEPA filtration system",
        "5-star NHTSA safety rating"
      ]
    },
    "Model X": {
      tagline: "The SUV that redefines what an SUV can be.",
      range: "333 miles (EPA est., Plaid)",
      acceleration: "2.5 seconds 0–60 mph* (Plaid)",
      topSpeed: "163 mph (Plaid)",
      power: "1,020 hp (Plaid tri-motor)",
      seating: "Up to 7 adults",
      storage: "91 cu ft",
      price: "$79,990 (base) — $99,990 (Plaid)",
      warranty: "4 years / 50,000 miles; Battery 8 years / 150,000 miles",
      chargingSpeed: "Up to 250 kW — adds up to 154 mi in 15 min",
      highlights: [
        "Signature Falcon Wing doors",
        "17\" cinematic touchscreen",
        "Medical-grade HEPA filtration",
        "Optional full 7-seat configuration",
        "Tesla's largest front-windshield glass"
      ]
    },
    "Model Y": {
      tagline: "The world's best-selling car — of any kind.",
      range: "330 miles (EPA est., Long Range AWD)",
      acceleration: "3.5 seconds 0–60 mph (AWD)",
      topSpeed: "135 mph",
      power: "AWD Dual Motor",
      seating: "Up to 7 adults (optional 3rd row)",
      storage: "76 cu ft",
      price: "$42,990 (RWD) — $52,990 (Long Range AWD)",
      warranty: "4 years / 50,000 miles; Battery 8 years / 120,000 miles",
      chargingSpeed: "Up to 250 kW — adds up to 170 mi in 15 min",
      highlights: [
        "15.4\" center touchscreen",
        "Panoramic glass roof",
        "Spacious cargo area with flat-fold rear seats",
        "Over-the-air software updates",
        "Optional tow hitch (3,500 lb capacity)"
      ]
    }
  },

  // ── Autopilot & FSD ─────────────────────────────────────────────────────
  autopilot: `**Tesla Autopilot** is included in every Tesla. It enables:
• **Traffic-Aware Cruise Control** — Matches surrounding traffic speed automatically.
• **Autosteer** — Steers within clearly marked lanes on highways.
• **Auto Lane Change** — Assists in moving to an adjacent lane.
• **Autopark** — Parallel & perpendicular parking assist.
• **Summon** — Moves the car in/out of tight spots via your phone.

**Full Self-Driving (FSD)** is available as an upgrade ($8,000) and adds:
• Navigate on Autopilot (highway on/off ramps)
• Auto Lane Change + Traffic Light & Stop Sign Control
• City Streets driving (beta)

⚠️ Active driver supervision is always required.`,

  // ── Charging ─────────────────────────────────────────────────────────────
  charging: `**Tesla Charging Options:**

🔴 **Supercharger (V3)** — The fastest option. Up to **250 kW** — adds ~150–174 miles in just 15 minutes. Over 45,000 Superchargers worldwide, all planned into Tesla navigation.

🔵 **Home Charging (Level 2, 240V)** — Tesla Wall Connector: Up to **48A / 11.5 kW** — adds ~30–40 miles per hour. Full charge overnight.

⚪ **Standard outlet (120V)** — Slowest option, adds ~3–5 miles/hr. Only for emergencies.

💡 **Cost:** Supercharger rates vary by location (~$0.25–0.50/kWh). Home charging is typically **3–4× cheaper** than gasoline.`,

  // ── Safety ───────────────────────────────────────────────────────────────
  safety: `**Tesla Safety Highlights:**
• Every Tesla model achieves **5-star NHTSA safety ratings** in all categories.
• **Rigid all-steel body** with reinforced side pillars and roof.
• **Ultra-low center of gravity** thanks to the floor-mounted battery — near-zero rollover risk.
• **8 cameras + 12 ultrasonic sensors** provide 360° awareness.
• **Active Safety features included:** Automatic Emergency Braking (AEB), Forward/Side Collision Warning, Blind Spot Monitoring, Lane Departure Avoidance.`,

  // ── Battery ───────────────────────────────────────────────────────────────
  battery: `**Tesla Battery Technology:**
🔋 **4680 Structural Cells** (next-gen): 5× more energy, 6× more power, 16% more range.
Tesla batteries are designed to last the vehicle's lifetime. The battery retains about **90%+ capacity after 200,000 miles** under normal use.

**Battery Warranty:**
• Model S & X: **8 years / 150,000 miles**, minimum 70% retention
• Model 3 & Y: **8 years / 120,000 miles**, minimum 70% retention

**Tips to preserve battery:** Charge to 80–90% daily; only charge to 100% before a long trip.`,

  // ── Services ──────────────────────────────────────────────────────────────
  services: `**Tesla Services:**
🔧 **Mobile Service** — Technicians come to you (home/office). ~80% of repairs completed without a service center visit.
🏬 **Tesla Service Centers** — Available in major cities. Book via the Tesla app.
📱 **Tesla App** — Monitor your car, control charging, pre-condition the cabin, receive diagnostics, and more.
🔄 **Over-the-Air Updates** — New features and improvements delivered wirelessly while you sleep.`,

  // ── Comparison ──────────────────────────────────────────────────────────
  comparison: `**Tesla Model Comparison:**

| Feature | Model 3 | Model Y | Model S | Model X |
|---|---|---|---|---|
| Starting Price | $38,990 | $42,990 | $74,990 | $79,990 |
| Range (est.) | 358 mi | 330 mi | 396 mi | 333 mi |
| 0–60 mph | 3.1s | 3.5s | 1.99s* | 2.5s* |
| Seating | 5 | 5–7 | 5 | 5–7 |
| Body Type | Sedan | SUV | Sedan | SUV |

*Plaid variant`,

  // ── General ─────────────────────────────────────────────────────────────
  about: `Tesla, Inc. was founded in **2003** in San Carlos, California. Its mission: *"Accelerate the world's transition to sustainable energy."*

🏭 Key facilities: Fremont Factory (CA), Gigafactory Nevada, Gigafactory Texas (Austin HQ), Gigafactory Berlin.

📊 Tesla delivered **1.8 million vehicles** in 2023. The **Model Y** became the best-selling car of any kind globally.

🌱 Tesla also produces solar panels, Solar Roof tiles, and the home/grid Powerwall battery — creating a complete sustainable energy ecosystem.`,

  // ── Warranty ─────────────────────────────────────────────────────────────
  warranty: `**Tesla Warranty Overview:**
• **Vehicle Limited Warranty:** 4 years or 50,000 miles (whichever comes first)
• **Battery & Drive Unit:**
  — Model 3 & Y: 8 years / 120,000 miles (min. 70% retention)
  — Model S & X: 8 years / 150,000 miles (min. 70% retention)
• **Rust Perforation:** 12 years, unlimited miles
• **Cosmetic/Body panels:** Not covered after delivery inspection period`,

  // ── Order & Delivery ─────────────────────────────────────────────────────
  order: `**How to Order a Tesla:**
1. Visit **tesla.com** and select your model.
2. Choose trim, color, wheels, and options.
3. Pay a refundable **$250 order deposit**.
4. Get matched to available inventory OR enter the production queue.
5. Schedule a delivery appointment — at a Tesla location or home delivery.
6. Payment is due at delivery (financing, cash, or trade-in).
7. Tesla app is required to complete delivery.

📦 **Current delivery wait times**: Model 3 & Y typically 2–6 weeks. Model S & X may be longer depending on configuration.`
};

// ── Intent Matching ──────────────────────────────────────────────────────────
const INTENTS = [
  // Greetings
  { patterns: [/\b(hi|hello|hey|howdy|good (morning|afternoon|evening))\b/i], handler: () =>
    `Hi there! 👋 I'm **Tesla Assist**, your AI guide to all things Tesla.\n\nI can help you with:\n• Model specs & pricing\n• Range & performance\n• Autopilot & FSD\n• Charging options\n• Safety & warranty\n• How to order\n\nWhat would you like to know?` },

  // Specific models
  { patterns: [/\bmodel s\b/i], handler: () => formatModelCard("Model S") },
  { patterns: [/\bmodel 3\b/i], handler: () => formatModelCard("Model 3") },
  { patterns: [/\bmodel x\b/i], handler: () => formatModelCard("Model X") },
  { patterns: [/\bmodel y\b/i], handler: () => formatModelCard("Model Y") },

  // All models / compare
  { patterns: [/\b(all models?|compar|lineup|which (car|model|tesla)|best (model|car|tesla))\b/i], handler: () => TESLA_KB.comparison },

  // Pricing / cost
  { patterns: [/\b(price|cost|how much|afford|expensive|cheap|starting|msrp)\b/i], handler: (q) => {
    const prices = Object.entries(TESLA_KB.models)
      .map(([name, d]) => `• **${name}:** ${d.price}`)
      .join('\n');
    return `**Tesla Pricing (2026):**\n\n${prices}\n\n💡 Federal tax credits of up to **$7,500** may apply for eligible buyers. Check tesla.com for current offers.`;
  }},

  // Range
  { patterns: [/\b(range|miles|distance|far|mile)\b/i], handler: () => `**Tesla Range Comparison:**\n• Model S (Plaid): **396 miles**\n• Model 3 (Long Range): **358 miles**\n• Model Y (Long Range): **330 miles**\n• Model X (Plaid): **333 miles**\n\n⚡ Range varies with speed, climate, temperature, and payload.` },

  // Performance / speed
  { patterns: [/\b(speed|fast|acceleration|0.60|0 to 60|horsepower|hp|torque|plaid|performance)\b/i], handler: () => `**Tesla Performance:**\n• Model S Plaid: **1.99s** 0–60 mph, 1,020 hp, 200 mph top speed\n• Model X Plaid: **2.5s** 0–60 mph, 1,020 hp\n• Model 3 AWD: **3.1s** 0–60 mph\n• Model Y AWD: **3.5s** 0–60 mph\n\n🏎️ All Teslas have **instant torque** available from 0 rpm — no gear shifts, no downtime.` },

  // Autopilot / FSD
  { patterns: [/\b(autopilot|self.?driving|fsd|full self|lane|cruise control|auto|navigate)\b/i], handler: () => TESLA_KB.autopilot },

  // Charging
  { patterns: [/\b(charg|supercharg|plug|battery fill|volt|kw|home charg|wall connector)\b/i], handler: () => TESLA_KB.charging },

  // Battery
  { patterns: [/\b(battery|4680|cell|degrad|lifespan|capacity|retain)\b/i], handler: () => TESLA_KB.battery },

  // Safety
  { patterns: [/\b(safe|nhtsa|crash|rating|star|airbag|collision|sensor|camera)\b/i], handler: () => TESLA_KB.safety },

  // Services
  { patterns: [/\b(service|mainten|repair|mobile service|app|ota|update|technician)\b/i], handler: () => TESLA_KB.services },

  // Warranty
  { patterns: [/\b(warranty|warrant|guarantee|cover)\b/i], handler: () => TESLA_KB.warranty },

  // Order / buy
  { patterns: [/\b(order|buy|purchas|how to get|delivery|deposit|refund)\b/i], handler: () => TESLA_KB.order },

  // About Tesla
  { patterns: [/\b(about tesla|company|founded|history|mission|elon|musk|gigafactor|where is|manufactur)\b/i], handler: () => TESLA_KB.about },

  // Seating / size
  { patterns: [/\b(seat|passenger|family|kids|children|space|room|cargo|trunk|storage)\b/i], handler: () => `**Tesla Seating & Space:**\n• **Model 3:** 5 adults, 15 cu ft trunk\n• **Model Y:** 5–7 adults (optional 3rd row), 76 cu ft cargo\n• **Model S:** 5 adults, 28 cu ft cargo\n• **Model X:** 5–7 adults, 91 cu ft cargo + Falcon Wing doors\n\n🚗 Need maximum space? **Model Y** or **Model X** are your best choices.` },

  // Tax credit
  { patterns: [/\b(tax credit|incentive|subsidy|government|rebate|irs|qualify)\b/i], handler: () => `**Tesla Tax Credits (US):**\nThe **Inflation Reduction Act** offers up to **$7,500** federal tax credit for eligible EVs.\n\n✅ Currently eligible (2026):\n• Model 3 Long Range (≤ $55K MSRP limit)\n• Model Y (≤ $80K MSRP limit)\n\n❌ Model S & X typically exceed MSRP limits for the credit.\n\n⚠️ Eligibility depends on your income, filing status, and VIN. Check tesla.com or consult a tax advisor.` },

  // Maintenance
  { patterns: [/\b(mainten|oil change|brakes|tire|rotate|annual|yearly|inspect|cost to maintain)\b/i], handler: () => `**Tesla Maintenance:**\n✅ No oil changes, no spark plugs, no engine tune-ups.\n\n**What Teslas do need:**\n• Tire rotation every 6,250 miles (or if >2/32" tread difference)\n• Cabin air filter: every 2 years (Model 3/Y) or 3 years (S/X)\n• A/C desiccant bag: every 3–6 years depending on model\n• Brake fluid test: every 2 years\n• Windshield washer fluid top-up as needed\n\n💡 Regenerative braking means brake pads last 2–3× longer than ICE vehicles.` },

  // Insurance
  { patterns: [/\b(insur|premiums?|cover|cost to insure)\b/i], handler: () => `**Tesla Insurance:**\nTesla offers its own **Tesla Insurance** in select US states — often 20–30% cheaper than traditional insurers for Tesla vehicles.\n\nPremiums vary by:\n• Model (Model 3 is typically the cheapest)\n• Your location, driving history, and age\n• Safety Score (Tesla's real-time driving metric)\n\n📲 You can manage Tesla Insurance directly through the Tesla app. Rates are updated monthly based on your Safety Score.` },

  // Cybertruck  
  { patterns: [/\b(cybertruck|cyber truck|pickup|truck)\b/i], handler: () => `**Tesla Cybertruck:**\n• Starting at **$60,990** (RWD)\n• Range up to **340 miles** (AWD) / **307 miles** (Cyberbeast)\n• 0–60: **2.6 seconds** (Cyberbeast)\n• Payload: up to **2,500 lbs**; Towing: up to **11,000 lbs**\n• 6-seat interior, stainless steel exoskeleton\n• Air suspension standard\n\nCurrently available for order on tesla.com.` },

  // Thank you
  { patterns: [/\b(thank|thanks|thx|appreciate|helpful)\b/i], handler: () => `You're welcome! 😊 Is there anything else about Tesla I can help you with?` },

  // Bye
  { patterns: [/\b(bye|goodbye|see you|cya|later|exit|close)\b/i], handler: () => `Goodbye! 👋 Happy to help anytime. Feel free to visit us at a Tesla showroom or at **tesla.com** to explore more. Drive sustainably! ⚡` },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatModelCard(name) {
  const m = TESLA_KB.models[name];
  return `**Tesla ${name}** — ${m.tagline}\n\n📏 **Range:** ${m.range}\n⚡ **0–60 mph:** ${m.acceleration}\n🏎️ **Top Speed:** ${m.topSpeed}\n💪 **Power:** ${m.power}\n👥 **Seating:** ${m.seating}\n📦 **Storage:** ${m.storage}\n💰 **Price:** ${m.price}\n🔋 **Battery Warranty:** ${m.warranty}\n⚡ **Charging:** ${m.chargingSpeed}\n\n✨ **Highlights:**\n${m.highlights.map(h => `• ${h}`).join('\n')}`;
}

function getResponse(input) {
  const q = input.trim();
  if (!q) return null;
  for (const intent of INTENTS) {
    if (intent.patterns.some(p => p.test(q))) {
      return intent.handler(q);
    }
  }
  // Fallback
  return `I'm not sure about that specific question, but I'm here to help with anything Tesla! 🚗\n\nTry asking about:\n• **Models** (Model S, 3, X, Y)\n• **Pricing** or **Range**\n• **Autopilot** / FSD\n• **Charging** options\n• **Safety** ratings\n• **How to order**\n\nWhat would you like to know?`;
}

// ── Markdown → HTML (minimal, inline only) ───────────────────────────────────
function parseMd(text) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:#f3f4f6;padding:1px 4px;border-radius:3px;font-size:12px;">$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank">$1</a>')
    .replace(/\n/g, '<br>');
}

// ── Quick replies ─────────────────────────────────────────────────────────────
const QUICK_REPLIES = [
  "Model S details", "Model 3 price", "Model Y specs", "Model X seats",
  "Compare all models", "Autopilot features", "Charging options", "How to order"
];

// ── Build UI ──────────────────────────────────────────────────────────────────
function buildChatbot() {
  // Inject CSS
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'css/chatbot.css';
  document.head.appendChild(link);

  // Toggle button
  const btn = document.createElement('button');
  btn.id = 'tesla-chat-btn';
  btn.title = 'Chat with Tesla Assist';
  btn.innerHTML = `
    <span id="chat-badge">1</span>
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
    </svg>`;

  // Chat window
  const win = document.createElement('div');
  win.id = 'tesla-chat-window';
  win.innerHTML = `
    <div id="chat-header">
      <div id="chat-header-avatar">⚡</div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:14px;">Tesla Assist</div>
        <div style="font-size:11px;color:#9ca3af;"><span class="chat-online-dot"></span>Online — Instant replies</div>
      </div>
      <button id="chat-close-btn" style="background:none;border:none;color:#9ca3af;cursor:pointer;font-size:20px;line-height:1;padding:0;" title="Close">✕</button>
    </div>
    <div id="chat-messages"></div>
    <div id="quick-replies"></div>
    <div id="chat-input-area">
      <input id="chat-input" type="text" placeholder="Ask about Tesla models, prices, range…" maxlength="300" autocomplete="off" />
      <button id="chat-send-btn" title="Send">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>`;

  document.body.appendChild(btn);
  document.body.appendChild(win);

  const messagesEl = win.querySelector('#chat-messages');
  const inputEl = win.querySelector('#chat-input');
  const quickRepliesEl = win.querySelector('#quick-replies');
  const badge = btn.querySelector('#chat-badge');
  let isOpen = false;

  // Toggle
  function toggle() {
    isOpen = !isOpen;
    win.classList.toggle('open', isOpen);
    badge.style.display = 'none'; // Hide badge on first open
  }
  btn.addEventListener('click', toggle);
  win.querySelector('#chat-close-btn').addEventListener('click', toggle);

  // Append message
  function appendMessage(text, role) {
    const div = document.createElement('div');
    div.className = `chat-bubble ${role}`;
    div.innerHTML = parseMd(text);
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  // Typing indicator
  function showTyping() {
    const div = document.createElement('div');
    div.className = 'chat-bubble bot';
    div.id = 'typing-indicator';
    div.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
  function hideTyping() {
    const t = document.getElementById('typing-indicator');
    if (t) t.remove();
  }

  // Build quick replies
  function renderQuickReplies(replies) {
    quickRepliesEl.innerHTML = '';
    replies.forEach(r => {
      const b = document.createElement('button');
      b.className = 'quick-reply-btn';
      b.textContent = r;
      b.addEventListener('click', () => {
        quickRepliesEl.innerHTML = '';
        handleSend(r);
      });
      quickRepliesEl.appendChild(b);
    });
  }

  // Send message flow
  function handleSend(text) {
    const q = (text || inputEl.value).trim();
    if (!q) return;
    inputEl.value = '';
    quickRepliesEl.innerHTML = '';
    appendMessage(q, 'user');

    showTyping();
    const delay = 700 + Math.random() * 500;
    setTimeout(() => {
      hideTyping();
      const resp = getResponse(q);
      appendMessage(resp, 'bot');
      // Show contextual quick replies
      renderQuickReplies(suggestFollowUps(q));
    }, delay);
  }

  function suggestFollowUps(q) {
    if (/model s/i.test(q)) return ["Model S price", "Compare all models", "Charging options", "Autopilot features"];
    if (/model 3/i.test(q)) return ["Model 3 vs Model Y", "Autopilot features", "How to order", "Tax credits"];
    if (/model x/i.test(q)) return ["Model X vs Model Y", "Seating options", "Charging options", "Model X price"];
    if (/model y/i.test(q)) return ["Model Y vs Model 3", "Towing capacity", "How to order", "Tax credits"];
    if (/price|cost|how much/i.test(q)) return ["Tax credits", "How to order", "Compare all models", "Financing"];
    if (/autopilot|fsd/i.test(q)) return ["Safety features", "Model S details", "How to order", "Charging options"];
    if (/charg/i.test(q)) return ["Supercharger locations", "Home charging", "Range comparison", "Model 3 specs"];
    if (/safe/i.test(q)) return ["Autopilot features", "Battery warranty", "Compare all models", "Model Y specs"];
    return QUICK_REPLIES.slice(0, 4);
  }

  // Send handlers
  win.querySelector('#chat-send-btn').addEventListener('click', () => handleSend());
  inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') handleSend(); });

  // Initial greeting
  setTimeout(() => {
    appendMessage("👋 Hi! I'm **Tesla Assist** — your AI guide to all things Tesla.\n\nAsk me anything about models, pricing, range, Autopilot, charging, safety, or how to order!", 'bot');
    renderQuickReplies(QUICK_REPLIES);
  }, 500);
}

// Boot when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', buildChatbot);
} else {
  buildChatbot();
}
