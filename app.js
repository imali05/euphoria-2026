import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import {
  getDatabase, ref, set, update, runTransaction, onValue
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYV4Dya3_JHN-V2tsDNa2EmuedT5Ii1ck",
  authDomain: "euphoria-2026-ef19f.firebaseapp.com",
  databaseURL: "https://euphoria-2026-ef19f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "euphoria-2026-ef19f",
  storageBucket: "euphoria-2026-ef19f.firebasestorage.app",
  messagingSenderId: "76781286495",
  appId: "1:76781286495:web:b5cbfc33606ea1374497ea"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const rootRef = ref(db, "euphoria2026");

const attendees = [
  { id: "5898", name: "Dasantha gammanpila" },
  { id: "3136", name: "Pradeepa Nilmini" },
  { id: "27937", name: "Tharaka Madusanka" },
  { id: "24393", name: "Manoj Hewawasam" },
  { id: "34910", name: "Dinidu Devendra" },
  { id: "32807", name: "Jeewantha" },
  { id: "32433", name: "Piyumi Ranasinghe" },
  { id: "38314", name: "Ruwan Tissera" },
  { id: "32805", name: "Upeka Sumanasekera" },
  { id: "30058", name: "Asanka Weerasinghe" },
  { id: "31224", name: "Visal Wijesinghe" },
  { id: "31960", name: "Thakshila Premawardana" },
  { id: "31517", name: "Natasha Goonerathne" },
  { id: "24930", name: "Ishadi Rathnayake" },
  { id: "31956", name: "Ajith Bandara" },
  { id: "27944", name: "Vimukthi Dharmarathna" },
  { id: "28999", name: "Manakal Athukorala" },
  { id: "28042", name: "Rashmi Yapapatune" },
  { id: "37677", name: "Dhanushka" },
  { id: "27968", name: "Shehani Ekanayake" },
  { id: "32366", name: "R M D P PELWATTA" },
  { id: "25594", name: "Thilina Samarakoon" },
  { id: "32468", name: "Vihanga" },
  { id: "31219", name: "Gihan" },
  { id: "25094", name: "Gamini Dandeniya" },
  { id: "26756", name: "Kasun Wijayawardana" },
  { id: "31346", name: "Pubudu" },
  { id: "22735", name: "Anuradha Wannisekara" },
  { id: "31962", name: "Isuru sampath" },
  { id: "22690", name: "Dileepa Nawarathne" },
  { id: "7837", name: "Ama sabihela" },
  { id: "31958", name: "Erandi Ekanayake" },
  { id: "25836", name: "Ruwan Gunawansha" },
  { id: "696", name: "prabashini premathilaka" },
  { id: "8241", name: "Mudith" },
  { id: "1296", name: "Nishara Madhushani Subasinghe" },
  { id: "40647", name: "Randika Tennakoon" },
  { id: "6762", name: "Isurika Muthugala" },
  { id: "6731", name: "Thilina Sanjeewa" },
  { id: "31475", name: "Manul Lakshika" },
  { id: "29023", name: "W.A.Dilhara Nadeeshani" },
  { id: "9719", name: "Kaveesha De Zoysa" },
  { id: "30380", name: "Tharinda Nikeshala" },
  { id: "8917", name: "Sehan Yakupitiyage" },
  { id: "8918", name: "Nimantha Weerathunga" },
  { id: "9385", name: "Sewwandini Karunarathna" },
  { id: "17471", name: "M.G.A.J lakmal de silva" },
  { id: "26323", name: "Manosha Ananda" },
  { id: "28232", name: "A T Yasith Ridma" },
  { id: "21066", name: "Nalin Bandara" },
  { id: "24966", name: "Oshan Bandara" },
  { id: "967", name: "Buddhika Warnasooriya" },
  { id: "7641", name: "Poornima" },
  { id: "23476", name: "Kapila" },
  { id: "2597", name: "Malmi Senaviratne" },
  { id: "8391", name: "Soorya" },
  { id: "23099", name: "SD SP kumarasiri" },
  { id: "27603", name: "Janith" },
  { id: "38969", name: "Amila thennakoon" },
  { id: "732672", name: "Thavishka Guruge" }
];

const attendeeById = Object.fromEntries(attendees.map(a => [a.id, a]));

function formatAttendee(a) {
  return `${a.name} (${a.id})`;
}

function characterSVG(id) {
  const svgs = {
    popularity: `<svg viewBox="0 0 80 80" width="60" height="60"><circle cx="40" cy="44" r="22" fill="#ffd479"/><circle cx="32" cy="39" r="3.5" fill="#1e1330"/><circle cx="48" cy="39" r="3.5" fill="#1e1330"/><path d="M29 50 Q40 62 51 50" stroke="#1e1330" stroke-width="3.5" fill="none" stroke-linecap="round"/><polygon points="40,6 45,18 58,18 47,26 51,38 40,30 29,38 33,26 22,18 35,18" fill="#ff5ec4"/></svg>`,
    comedy: `<svg viewBox="0 0 80 80" width="60" height="60"><circle cx="40" cy="43" r="23" fill="#ff9e7d"/><circle cx="31" cy="35" r="5" fill="#fff"/><circle cx="31" cy="35" r="2" fill="#1e1330"/><circle cx="49" cy="35" r="5" fill="#fff"/><circle cx="49" cy="35" r="2" fill="#1e1330"/><path d="M25 47 Q40 68 55 47 Z" fill="#4b1028"/><ellipse cx="40" cy="56" rx="7" ry="4" fill="#ff5e8a"/><path d="M18 22 L28 28 M62 22 L52 28" stroke="#ffe77a" stroke-width="3" stroke-linecap="round"/></svg>`,
    dance: `<svg viewBox="0 0 80 80" width="60" height="60"><circle cx="40" cy="24" r="11" fill="#79e0eb"/><path d="M22 52 L40 37 L58 48" stroke="#f4bde2" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 37 L37 56 L24 71 M37 56 L54 68" stroke="#e8c477" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    helping: `<svg viewBox="0 0 80 80" width="60" height="60"><circle cx="40" cy="43" r="22" fill="#8ef6c8"/><circle cx="32" cy="39" r="3.2" fill="#152238"/><circle cx="48" cy="39" r="3.2" fill="#152238"/><path d="M31 50 Q40 58 49 50" stroke="#152238" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M14 58 Q25 48 35 58 M66 58 Q55 48 45 58" stroke="#fff0c7" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
    vibe: `<svg viewBox="0 0 80 80" width="60" height="60"><circle cx="40" cy="45" r="22" fill="#ff7b54"/><rect x="24" y="34" width="13" height="9" rx="3" fill="#0c102c" stroke="#ffe77a" stroke-width="2"/><rect x="43" y="34" width="13" height="9" rx="3" fill="#0c102c" stroke="#ffe77a" stroke-width="2"/><path d="M37 38 L43 38" stroke="#ffe77a" stroke-width="2.5"/><path d="M31 54 Q40 62 49 54" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><polygon points="44,4 32,23 41,23 36,36 52,17 43,17" fill="#ffe77a"/></svg>`
  };
  return svgs[id] || "";
}

const categories = [
  { id: "popularity", title: "MR. & MS. POPULARITY", emoji: "🌟", prompt: "The person everyone knows and loves!" },
  { id: "comedy", title: "COMEDY LEGEND", emoji: "😂", prompt: "The person who makes everyone laugh!" },
  { id: "dance", title: "DANCE FLOOR DESTROYER", emoji: "💃", prompt: "The ultimate dancing superstar!" },
  { id: "helping", title: "MR. & MS. HELPING HAND", emoji: "🤝", prompt: "Always ready to help everyone!" },
  { id: "vibe", title: "VIBE CREATOR", emoji: "🔥", prompt: "The person who brings energy wherever they go!" }
];

// Direct admin password (change to your own password before publishing)
const ADMIN_PASSWORD = "party2026";

let currentAttendeeId = "", currentCategoryIndex = 0;
let choices = {}, voterNames = {}, submitted = new Set(), results = {}, nomineeMap = {};
let votingOpen = true, published = false;
let votingStartAt = null, votingEndAt = null;
let failedAttempts = 0, lockoutUntil = 0, toastTimer = null;

function encodeKey(str) { return String(str).replace(/[.#$[\]]/g, "_"); }
function displayNominee(key) { return nomineeMap[key] || key; }

function toDatetimeLocalValue(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function isVotingCurrentlyOpen(now = Date.now()) {
  if (!votingOpen) return false;
  if (votingStartAt && now < votingStartAt) return false;
  if (votingEndAt && now > votingEndAt) return false;
  return true;
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

function attach3DTilt(el) {
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.03)`;
  });
  el.addEventListener("mouseleave", () => { el.style.transform = ""; });
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "winners") renderWinners();
  if (id === "admin" && document.getElementById("adminDashboard").style.display === "block") renderAdmin();
  window.scrollTo(0, 0);
}

function enterVoting() {
  const name = (document.getElementById("voterNameInput")?.value || "").trim();
  const rawId = (document.getElementById("voterIdInput")?.value || "").trim();
  if (!name) { alert("Please enter your name."); return; }
  if (!rawId) { alert("Please enter your ID / EPF."); return; }

  const id = rawId.toLowerCase();
  const key = encodeKey(id);
  if (submitted.has(id) || submitted.has(key)) {
    alert("This ID has already submitted votes.");
    return;
  }
  if (!isVotingCurrentlyOpen()) {
    if (votingStartAt && Date.now() < votingStartAt) alert("Voting has not started yet.");
    else if (votingEndAt && Date.now() > votingEndAt) alert("Voting time has ended.");
    else alert("Voting is currently closed.");
    return;
  }

  currentAttendeeId = id;
  voterNames[id] = name;
  if (!choices[id]) choices[id] = {};

  document.getElementById("welcomeName").textContent =
    `Welcome, ${name} (${rawId})! Tap a category to vote one by one.`;
  document.getElementById("categoryGrid").parentElement.style.display = "block";
  document.getElementById("selectionPanel").style.display = "none";
  document.getElementById("summaryPanel").style.display = "block";
  renderCategories();
  renderSummary();
  showPage("voting");
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = "";
  categories.forEach((c, idx) => {
    const pickedId = choices[currentAttendeeId]?.[c.id];
    const pickedLabel = pickedId && attendeeById[pickedId] ? formatAttendee(attendeeById[pickedId]) : pickedId;
    const b = document.createElement("button");
    b.className = "category" + (pickedId ? " selected" : "");
    b.innerHTML = `<div class="category-top"><div class="char-art sm">${characterSVG(c.id)}</div><div><b>${c.title}</b><small>${c.prompt}</small></div></div><small style="color:${pickedId ? "var(--gold)" : "var(--cyan)"}">${pickedLabel ? "✓ " + pickedLabel : "Tap to vote →"}</small>`;
    b.onclick = () => openCategoryByIndex(idx);
    attach3DTilt(b);
    grid.appendChild(b);
  });
  updateProgress();
}

function backToCategories() {
  document.getElementById("selectionPanel").style.display = "none";
  document.getElementById("categoryGrid").parentElement.style.display = "block";
  document.getElementById("summaryPanel").style.display = "block";
  renderCategories();
}

function openCategoryByIndex(idx) {
  currentCategoryIndex = Math.max(0, Math.min(categories.length - 1, idx));
  const c = categories[currentCategoryIndex];
  document.getElementById("categoryGrid").parentElement.style.display = "none";
  document.getElementById("summaryPanel").style.display = "none";
  document.getElementById("selectionPanel").style.display = "block";
  document.getElementById("categoryStepBadge").textContent = `Category ${currentCategoryIndex + 1} of ${categories.length}`;
  document.getElementById("categoryArt").innerHTML = characterSVG(c.id);
  document.getElementById("categoryTitle").textContent = c.emoji + " " + c.title;
  document.getElementById("categoryPrompt").textContent = c.prompt;
  document.getElementById("nomineeSearch").value = "";
  document.getElementById("prevCatBtn").disabled = currentCategoryIndex === 0;
  document.getElementById("nextCatBtn").textContent = currentCategoryIndex === categories.length - 1 ? "REVIEW & SUBMIT →" : "NEXT CATEGORY →";
  renderNames();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function stepCategory(delta) {
  if (delta > 0 && currentCategoryIndex === categories.length - 1) { openSummaryPage(); return; }
  openCategoryByIndex(currentCategoryIndex + delta);
}

function openSummaryPage() {
  document.getElementById("categoryGrid").parentElement.style.display = "none";
  document.getElementById("selectionPanel").style.display = "none";
  document.getElementById("summaryPanel").style.display = "block";
  renderSummary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderNames() {
  const c = categories[currentCategoryIndex];
  const box = document.getElementById("nomineeList");
  box.innerHTML = "";
  const q = document.getElementById("nomineeSearch").value.toLowerCase().trim();
  attendees
    .filter(a => a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q))
    .forEach(a => {
      const isChosen = choices[currentAttendeeId]?.[c.id] === a.id;
      const b = document.createElement("button");
      b.className = "name" + (isChosen ? " chosen" : "");
      b.innerHTML = `<span>${formatAttendee(a)}</span><span>${isChosen ? "✓" : "○"}</span>`;
      b.onclick = () => {
        choices[currentAttendeeId][c.id] = a.id;
        updateProgress(); renderNames(); renderSummary();
        showToast(`Voted ${a.name} for ${c.title}`);
        setTimeout(() => {
          if (currentCategoryIndex < categories.length - 1) openCategoryByIndex(currentCategoryIndex + 1);
          else openSummaryPage();
        }, 260);
      };
      box.appendChild(b);
    });
}

function updateProgress() {
  const total = categories.length;
  const count = Object.keys(choices[currentAttendeeId] || {}).length;
  document.getElementById("progressText").textContent = count + " / " + total + " selected";
  document.getElementById("progressBar").style.width = (count / total * 100) + "%";
}

function renderSummary() {
  const box = document.getElementById("summaryList");
  const picked = choices[currentAttendeeId] || {};
  box.innerHTML = "";
  categories.forEach((c, idx) => {
    const pickedId = picked[c.id];
    const label = pickedId && attendeeById[pickedId] ? formatAttendee(attendeeById[pickedId]) : pickedId;
    const r = document.createElement("div");
    r.className = "result";
    r.innerHTML = `<span>${c.emoji} ${c.title}</span><b>${label || "<span style='color:var(--pink)'>Not selected</span>"} <button class='btn' style='padding:5px 10px;margin-left:8px' onclick='openCategoryByIndex(${idx})'>Change</button></b>`;
    box.appendChild(r);
  });
  updateProgress();
}

async function submitVotes() {
  const voterId = currentAttendeeId;
  if (!voterId) { alert("Please log in first."); showPage("login"); return; }
  if (!isVotingCurrentlyOpen()) {
    if (votingStartAt && Date.now() < votingStartAt) alert("Voting has not started yet.");
    else if (votingEndAt && Date.now() > votingEndAt) alert("Voting time has ended.");
    else alert("Voting is currently closed.");
    return;
  }
  const picked = choices[voterId] || {};
  const missingIdx = categories.findIndex(c => !picked[c.id]);
  if (missingIdx !== -1) {
    alert("Please select one person in all " + categories.length + " categories.");
    openCategoryByIndex(missingIdx);
    return;
  }

  const voterKey = encodeKey(voterId);
  const voterRef = ref(db, `euphoria2026/submitted/${voterKey}`);
  let alreadyVoted = false;

  await runTransaction(voterRef, (curr) => {
    if (curr === true) {
      alreadyVoted = true;
      return curr;
    }
    return true;
  });

  if (alreadyVoted) {
    submitted.add(voterKey);
    alert("This ID has already submitted votes.");
    return;
  }

  if (!confirm("Submit all your votes? You cannot change them.")) {
    await set(voterRef, null);
    return;
  }

  const mapUpdates = {};
  for (const c of categories) {
    const nomineeId = picked[c.id];
    const nomineeKey = encodeKey(nomineeId);
    const person = attendeeById[nomineeId];
    mapUpdates[nomineeKey] = person ? formatAttendee(person) : nomineeId;
    await runTransaction(ref(db, `euphoria2026/results/${c.id}/${nomineeKey}`), (curr) => (curr || 0) + 1);
  }
  await update(ref(db, "euphoria2026/nomineeMap"), mapUpdates);
  if (voterNames[voterId]) {
    await update(ref(db, "euphoria2026/voterNames"), { [voterKey]: voterNames[voterId] });
  }

  burstConfetti();
  alert("Thank you! Your votes have been submitted. 🎉");
  currentAttendeeId = "";
  showPage("home");
}

function adminLogin() {
  const errEl = document.getElementById("adminError");
  const now = Date.now();
  if (now < lockoutUntil) {
    errEl.textContent = `Too many failed attempts. Try again in ${Math.ceil((lockoutUntil - now) / 1000)}s.`;
    return;
  }
  const inputEl = document.getElementById("adminPassword");
  const entered = inputEl.value;
  inputEl.value = "";
  if (entered !== ADMIN_PASSWORD) {
    failedAttempts++;
    if (failedAttempts >= 5) {
      lockoutUntil = Date.now() + 30000;
      failedAttempts = 0;
      errEl.textContent = "Locked for 30 seconds.";
    } else {
      errEl.textContent = "Incorrect admin password.";
    }
    return;
  }
  failedAttempts = 0;
  errEl.textContent = "";
  document.getElementById("adminLogin").style.display = "none";
  document.getElementById("adminDashboard").style.display = "block";
  renderAdmin();
}

function renderAdmin() {
  document.getElementById("totalVotes").textContent = submitted.size;
  document.getElementById("participation").textContent = submitted.size;
  document.getElementById("totalAttendees").textContent = attendees.length;
  document.getElementById("totalCategories").textContent = categories.length;
  document.getElementById("votingStatus").textContent = isVotingCurrentlyOpen() ? "Voting is OPEN" : "Voting is CLOSED";

  const startEl = document.getElementById("votingStartInput");
  const endEl = document.getElementById("votingEndInput");
  if (startEl && document.activeElement !== startEl) startEl.value = toDatetimeLocalValue(votingStartAt);
  if (endEl && document.activeElement !== endEl) endEl.value = toDatetimeLocalValue(votingEndAt);

  const hintEl = document.getElementById("scheduleHint");
  if (hintEl) {
    const parts = [];
    if (votingStartAt) parts.push("Start: " + new Date(votingStartAt).toLocaleString());
    if (votingEndAt) parts.push("End: " + new Date(votingEndAt).toLocaleString());
    hintEl.textContent = parts.length ? parts.join(" · ") : "No schedule set. Manual voting toggle is active.";
  }

  const pubBtn = document.getElementById("publishWinnersBtn");
  if (pubBtn) pubBtn.disabled = false;

  const box = document.getElementById("adminResults");
  box.innerHTML = "";
  categories.forEach(c => {
    const counts = results[c.id] || {};
    const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = ranked.reduce((s, x) => s + x[1], 0);
    const section = document.createElement("div");
    section.style.marginBottom = "24px";
    section.innerHTML = `<h3 style="color:var(--gold)">${c.emoji} ${c.title}</h3>`;
    if (!ranked.length) section.innerHTML += "<p style='color:var(--muted)'>No votes yet.</p>";
    ranked.forEach(([key, v], i) => {
      const pct = total ? Math.round(v / total * 100) : 0;
      const row = document.createElement("div");
      row.innerHTML = `<div class="result"><span>${i + 1}. ${displayNominee(key)}</span><b>${v} votes · ${pct}%</b></div><div class="bar"><span style="width:${pct}%"></span></div>`;
      section.appendChild(row);
    });
    box.appendChild(section);
  });
}

async function saveVotingSchedule() {
  const startVal = document.getElementById("votingStartInput")?.value || "";
  const endVal = document.getElementById("votingEndInput")?.value || "";
  const startTs = startVal ? new Date(startVal).getTime() : null;
  const endTs = endVal ? new Date(endVal).getTime() : null;

  if (startTs && endTs && endTs <= startTs) {
    alert("Voting end time must be after start time.");
    return;
  }

  await update(ref(db, "euphoria2026/config"), {
    votingStartAt: startTs,
    votingEndAt: endTs
  });
  showToast("Voting schedule saved.");
}

async function clearVotingSchedule() {
  await update(ref(db, "euphoria2026/config"), {
    votingStartAt: null,
    votingEndAt: null
  });
  const startEl = document.getElementById("votingStartInput");
  const endEl = document.getElementById("votingEndInput");
  if (startEl) startEl.value = "";
  if (endEl) endEl.value = "";
  showToast("Schedule cleared.");
}

async function toggleVoting() {
  await update(ref(db, "euphoria2026/config"), { votingOpen: !votingOpen });
}

async function publishWinners() {
  if (!confirm("Publish the current top-voted names as official winners?")) return;
  await update(ref(db, "euphoria2026/config"), { published: true });
  burstConfetti();
  alert("Winners published!");
}

async function unpublishWinners() {
  if (!confirm("Hide published winners again?")) return;
  await update(ref(db, "euphoria2026/config"), { published: false });
  showToast("Winners hidden.");
}

function renderWinners() {
  const box = document.getElementById("winnerList");
  box.innerHTML = "";
  let has = false;
  categories.forEach(c => {
    const ranked = Object.entries(results[c.id] || {}).sort((a, b) => b[1] - a[1]);
    if (!ranked.length) return;
    has = true;
    const div = document.createElement("div");
    div.className = "winner";
    div.innerHTML = `<div class="char-art sm" style="margin:0 auto 10px">${characterSVG(c.id)}</div><div class="trophy">🏆</div><div style="color:var(--gold);font-weight:bold">${c.title}</div><h2>${published ? displayNominee(ranked[0][0]) : "Winner not published"}</h2><div style="color:var(--muted)">${published ? "EUPHORIA 2026 PARTY STAR" : "Results are awaiting publication"}</div>`;
    attach3DTilt(div);
    box.appendChild(div);
  });
  document.getElementById("winnerMessage").style.display = has ? "none" : "block";
  if (!published && has) document.getElementById("winnerMessage").style.display = "block";
}

function exportCSV() {
  const rows = [["Category", "Nominee", "Votes"]];
  categories.forEach(c => Object.entries(results[c.id] || {}).forEach(([k, v]) => rows.push([c.title, displayNominee(k), v])));
  const csv = rows.map(r => r.map(x => '"' + String(x).replaceAll('"', '""') + '"').join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "Euphoria_Results.csv";
  a.click();
}

onValue(rootRef, (snap) => {
  const data = snap.val() || {};
  results = data.results || {};
  nomineeMap = data.nomineeMap || {};
  voterNames = data.voterNames || {};
  submitted = new Set(Object.keys(data.submitted || {}));
  votingOpen = data.config?.votingOpen ?? true;
  votingStartAt = data.config?.votingStartAt ?? null;
  votingEndAt = data.config?.votingEndAt ?? null;
  published = data.config?.published ?? false;
  if (document.getElementById("winners")?.classList.contains("active")) renderWinners();
  if (document.getElementById("adminDashboard")?.style.display === "block") renderAdmin();
});

setInterval(() => {
  if (document.getElementById("adminDashboard")?.style.display === "block") {
    renderAdmin();
  }
}, 15000);

const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
let W = canvas.width = window.innerWidth, H = canvas.height = window.innerHeight;
window.addEventListener("resize", () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });
const palette = ["#e8c477", "#f4bde2", "#79e0eb", "#ffffff"];
const sparkles = Array.from({ length: 55 }, () => ({
  x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.5 + 0.8,
  vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
  c: palette[Math.floor(Math.random() * palette.length)], a: Math.random() * 0.6 + 0.2
}));
let confetti = [];

function burstConfetti() {
  for (let i = 0; i < 75; i++) {
    confetti.push({
      x: W / 2, y: H / 2, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.75) * 14,
      s: Math.random() * 7 + 4, c: palette[Math.floor(Math.random() * palette.length)], life: 95
    });
  }
}

function animateBg() {
  ctx.clearRect(0, 0, W, H);
  sparkles.forEach(s => {
    s.x += s.vx; s.y += s.vy;
    if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
    if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
    ctx.globalAlpha = s.a; ctx.fillStyle = s.c;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
  });
  confetti = confetti.filter(k => k.life > 0);
  confetti.forEach(k => {
    k.x += k.vx; k.y += k.vy; k.vy += 0.24; k.life--;
    ctx.globalAlpha = k.life / 95; ctx.fillStyle = k.c;
    ctx.fillRect(k.x, k.y, k.s, k.s * 0.6);
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateBg);
}
animateBg();

// HTML onclick attributes need global references when using <script type="module">
Object.assign(window, {
  showPage, enterVoting, backToCategories,
  openCategoryByIndex, stepCategory, renderNames, submitVotes,
  adminLogin, saveVotingSchedule, clearVotingSchedule,
  toggleVoting, publishWinners, unpublishWinners, exportCSV
});

document.querySelectorAll(".poster-card").forEach(attach3DTilt);
document.getElementById("homeCategoryStat").textContent = `🎉 ${categories.length} FUN CATEGORIES`;
document.getElementById("totalAttendees").textContent = attendees.length;