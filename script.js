// ฟังก์ชันช่วยหา element ตาม id
const $ = (id) => document.getElementById(id);

// ===== สลับธีมกลางวัน(เขียว)/กลางคืน(เทาดำ) และจำค่าไว้ =====
const root = document.documentElement;
const toggle = $("themeToggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  // อยู่ธีมกลางวัน ปุ่มโชว์ 🌙 (กดแล้วไปกลางคืน) / อยู่ธีมกลางคืน ปุ่มโชว์ ☀️
  if (toggle) toggle.textContent = theme === "day" ? "🌙" : "☀️";
}
let saved = "day";
try { saved = localStorage.getItem("theme") || "day"; } catch (e) {}
applyTheme(saved);

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "day" ? "night" : "day";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
}

// ===== คำทักทายตามเวลา =====
const greetingEl = $("greeting");
if (greetingEl) {
  const hour = new Date().getHours();
  let greet = "สวัสดีตอนค่ำ 🌙";
  if (hour >= 5 && hour < 12) greet = "สวัสดีตอนเช้า ☀️";
  else if (hour >= 12 && hour < 17) greet = "สวัสดีตอนบ่าย 🌤️";
  else if (hour >= 17 && hour < 20) greet = "สวัสดีตอนเย็น 🌇";
  greetingEl.textContent = greet;
}

// ===== ฟอร์มติดต่อ: แสดงข้อความหลังกดส่ง =====
const form = document.querySelector(".contact-form");
const statusEl = $("formStatus");
if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements["name"].value.trim();
    const message = form.elements["message"].value.trim();

    if (!name || !message) {
      statusEl.textContent = "กรุณากรอกชื่อและข้อความให้ครบ";
      statusEl.classList.add("error");
      return;
    }
    statusEl.classList.remove("error");
    statusEl.textContent = `ขอบคุณคุณ${name} ที่ส่งข้อความมานะคะ 💚`;
    form.reset();
    setTimeout(() => { statusEl.textContent = ""; }, 6000);
  });
}

// ===== สร้างดาวสุ่มตำแหน่ง (เห็นเฉพาะธีมกลางคืน) =====
const starsBox = $("stars");
if (starsBox) {
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = Math.random() * 2.5 + 1;
    s.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      width:${size}px; height:${size}px;
      --d:${2 + Math.random() * 4}s;
      --delay:${Math.random() * 4}s;`;
    starsBox.appendChild(s);
  }
}

// ===== แสงเรืองตามเมาส์ =====
const glow = $("glow");
if (glow) {
  window.addEventListener("mousemove", (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}

// ===== แถบความคืบหน้า + ปุ่มกลับขึ้นบน =====
const progress = $("progress");
const toTop = $("toTop");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  if (progress && max > 0) progress.style.width = (h.scrollTop / max) * 100 + "%";
  if (toTop) toTop.classList.toggle("show", h.scrollTop > 400);
});
if (toTop) {
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ===== ประกายดาวตอนคลิก =====
document.addEventListener("click", (e) => {
  for (let i = 0; i < 8; i++) {
    const sp = document.createElement("span");
    sp.className = "spark";
    sp.textContent = ["✦", "✧", "★"][i % 3];
    const angle = (Math.PI * 2 * i) / 8;
    const dist = 40 + Math.random() * 30;
    sp.style.left = e.clientX + "px";
    sp.style.top = e.clientY + "px";
    sp.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    sp.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 800);
  }
});

// ===== ข้อความพิมพ์เอง =====
const typingEl = $("typing");
if (typingEl) {
  const words = ["Web Developer", "Digital Creator", "Graphic Designer", "Canva Lover"];
  let w = 0, c = 0, deleting = false;

  function type() {
    const word = words[w];
    typingEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(type, 110); }
    else if (!deleting) { deleting = true; setTimeout(type, 1400); }
    else if (c > 0) { c--; setTimeout(type, 60); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
  }
  type();
}

// ===== กล่องต่าง ๆ ค่อย ๆ ลอยขึ้นตอนเลื่อนมาถึง =====
const revealItems = document.querySelectorAll(".container, .card, .education-item");
revealItems.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = (i % 3) * 0.1 + "s";
});
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      // เลิกใช้ reveal หลังโชว์เสร็จ เพื่อไม่ให้ชนกับ hover ของการ์ด
      setTimeout(() => {
        entry.target.classList.remove("reveal", "visible");
        entry.target.style.transitionDelay = "";
      }, 900);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach((el) => revealObs.observe(el));

// ===== การ์ดเอียงตามเมาส์ =====
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transition = "transform .08s, box-shadow .3s";
    card.style.transform =
      `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-10px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transition = "";
    card.style.transform = "";
  });
});

// ===== ไฮไลต์เมนูตามส่วนที่กำลังดู =====
const links = document.querySelectorAll(".nav-links a");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));
const navObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach((s) => s && navObs.observe(s));