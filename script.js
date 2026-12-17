/* ===== Edit your content here ===== */
const CONFIG = {
  email: "rynierachas08@gmail.com",        // shown in Contact
  formEndpoint: "",                        // e.g. "https://formspree.io/f/xxxxxxx". Leave empty until set up.
  projectUrl: "https://ics-dev.io/coopserve/",                          // live demo URL, if any
  repoUrl: "https://github.com/Yily1/COOP_System"                              // GitHub repo URL, if any
};
const ROLES = ["BSIT Student", "Web Developer", "Aspiring IT Professional"];
const TECH = ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]; // replace with the technologies your project actually uses
const ACTIVITIES = [
 {
  title: "Cybersecurity 101: From Threat Detection and Digital Protection",
  type: "Seminar",
  date: "September 7, 2026",
  desc: "Learned about cybersecurity threats, digital protection, and basic techniques for keeping information secure.",
  img: "assets/cybersecurity.png"
},
{
  title: "Connected Intelligence: Data Analytics and Multimedia for IoT and Digital Future",
  type: "Seminar",
  date: "September 8, 2026",
  desc: "Gained insights into data analytics, multimedia, and the role of IoT in emerging digital technologies.",
  img: "assets/connected-intelligence.png"
},
{
  title: "Software Freedom Day Bukidnon 2026",
  type: "Event",
  date: "September 19, 2026",
  desc: "Participated in an event promoting open-source software, collaboration, and technology innovation.",
  img: "assets/sfd.jpg"
},
{
  title: "Code Camps: SUI",
  type: "Training",
  date: "September 25, 2026",
  desc: "Joined a hands-on learning activity focused on exploring blockchain technology and the Sui ecosystem.",
  img: "assets/code-camps.png"
},
{
  title: "Bukidnon Inter-Campus Technology Competition",
  type: "Competition",
  date: "September 24, 2026",
  desc: "Achieved Champion in Frontend Forge, showcasing our team's frontend development skills, creativity, and problem-solving abilities.",
  img: "assets/technology-competition.jpeg"
}
  // optional per item: date: "Month DD, YYYY", desc: "...", img: "assets/file.jpg"
];
/* ================================== */
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$("#year").textContent = new Date().getFullYear();
$("#emailLink").textContent = CONFIG.email;
$("#emailLink").href = "mailto:" + CONFIG.email;

// tech tags + activities
$("#tags").innerHTML = TECH.map(t => `<li>${esc(t)}</li>`).join("");
$("#acts").innerHTML = ACTIVITIES.map(a => `
  <article class="card act">
    <div class="img">${a.img ? `<img src="${esc(a.img)}" alt="${esc(a.title)}" loading="lazy">` : "Certificate or event photo"}</div>
    <div class="in"><p class="type">${esc(a.type)}</p><p class="date">${esc(a.date || "Date to be added")}</p>
    <h3>${esc(a.title)}</h3><p class="${a.desc ? "" : "ph"}">${esc(a.desc || "Add a short description of what you learned or did.")}</p></div>
  </article>`).join("");

// project buttons: only active when a real URL is set
[["viewProject", CONFIG.projectUrl], ["repoBtn", CONFIG.repoUrl]].forEach(([id, url]) => {
  const b = $("#" + id);
  if (url) { b.href = url; b.target = "_blank"; b.rel = "noopener noreferrer"; }
  else { b.classList.add("off"); b.setAttribute("aria-disabled", "true"); b.tabIndex = -1; b.title = "Link not available yet"; b.addEventListener("click", e => e.preventDefault()); }
});
const more = $(".more"), details = $("#details");
more.addEventListener("click", () => {
  const open = details.hidden;
  details.hidden = !open; more.setAttribute("aria-expanded", open);
  more.textContent = open ? "Hide overview and key features" : "Show overview and key features";
});

// typing effect
(function () {
  const el = $("#typed"); let r = 0, c = 0, del = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = ROLES[0]; return; }
  (function tick() {
    const w = ROLES[r];
    c += del ? -1 : 1; el.textContent = w.slice(0, c);
    let d = del ? 40 : 85;
    if (!del && c === w.length) { del = true; d = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; d = 350; }
    setTimeout(tick, d);
  })();
})();

// mobile menu + navbar state
const burger = $("#burger"), menu = $("#menu");
const setMenu = o => { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => e.target.closest("a") && setMenu(false));
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 10), { passive: true });

// active section highlight
const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

// section reveal
document.querySelectorAll(".sec .wrap").forEach(w => w.classList.add("reveal"));
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(n => rv.observe(n));

// contact form
const form = $("#form"), fb = $("#feedback");
const rules = {
  name: v => v.trim().length >= 2 || "Enter your full name.",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email address, like name@example.com.",
  subject: v => v.trim().length >= 3 || "Enter a subject (at least 3 characters).",
  message: v => v.trim().length >= 10 || "Write a message of at least 10 characters."
};
function check(f) {
  const r = rules[f.name](f.value), ok = r === true;
  f.setAttribute("aria-invalid", !ok); f.nextElementSibling.textContent = ok ? "" : r; return ok;
}
form.querySelectorAll("input,textarea").forEach(f => f.addEventListener("blur", () => check(f)));
form.addEventListener("submit", async e => {
  e.preventDefault(); fb.className = "feedback"; fb.textContent = "";
  const fields = [...form.querySelectorAll("input,textarea")];
  const valid = fields.map(check).every(Boolean);
  if (!valid) { fb.className = "feedback bad"; fb.textContent = "Fix the highlighted fields and try again."; fields.find(f => f.getAttribute("aria-invalid") === "true").focus(); return; }
  const data = Object.fromEntries(new FormData(form));
  if (!CONFIG.formEndpoint) {
    // No backend configured: open the visitor's mail app instead of pretending the message was sent.
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")")}`;
    fb.className = "feedback"; fb.textContent = "Your email app should open with the message ready. Press send there to deliver it."; return;
  }
  const btn = form.querySelector("button"); btn.disabled = true; btn.textContent = "Sending...";
  try {
    const res = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw 0;
    form.reset(); fb.className = "feedback ok"; fb.textContent = "Message sent. Thank you, I'll reply soon.";
  } catch { fb.className = "feedback bad"; fb.textContent = "The message could not be sent. Check your connection or email me directly."; }
  btn.disabled = false; btn.textContent = "Send message";
});