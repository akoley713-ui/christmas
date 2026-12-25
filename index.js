// ---------- countdown ----------
const ids = ["days", "hours", "minutes", "seconds"];
const countBox = document.getElementById("days").parentElement;

function tick() {
  const now = new Date();

  // on the 25th itself, wish instead of counting
  if (now.getMonth() === 11 && now.getDate() === 25) {
    countBox.innerHTML = "<h2>Merry Christmas! 🎄</h2><p>Aaj hi hai wo din. Enjoy karo!</p>";
    clearInterval(timer);
    return;
  }

  let target = new Date(now.getFullYear(), 11, 25);
  if (now > target) target = new Date(now.getFullYear() + 1, 11, 25);

  const s = Math.floor((target - now) / 1000);
  const values = [
    Math.floor(s / 86400),
    Math.floor(s / 3600) % 24,
    Math.floor(s / 60) % 60,
    s % 60
  ];

  ids.forEach((id, i) => {
    document.getElementById(id).textContent = String(values[i]).padStart(2, "0");
  });
}

const timer = setInterval(tick, 1000);
tick();

// ---------- popup ----------
const popup = document.getElementById("popup");
const openBtn = document.getElementById("open-popup");

function closePopup() {
  popup.classList.remove("open");
  openBtn.focus();
}

openBtn.addEventListener("click", () => {
  popup.classList.add("open");
  popup.querySelector("input").focus();
});
document.getElementById("close-popup").addEventListener("click", closePopup);
popup.addEventListener("click", e => { if (e.target === popup) closePopup(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && popup.classList.contains("open")) closePopup();
});

// ---------- send the wish without leaving the page ----------
const form = popup.querySelector("form");
const note = popup.querySelector(".popup-description");

form.addEventListener("submit", async e => {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  btn.textContent = "Sending...";

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error();
    form.reset();
    note.textContent = "Mil gaya aapka message. Thank you! ❤️";
  } catch {
    note.textContent = "Message nahi gaya. Internet check karke dobara try karo.";
  }

  btn.disabled = false;
  btn.textContent = "Send Message ✨";
});

// "Discover the magic" scrolls down to the letter
document.querySelector("#home button").addEventListener("click", () => {
  document.getElementById("about").scrollIntoView();
});

// ---------- light snowfall ----------
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const canvas = document.createElement("canvas");
  canvas.id = "snow";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  };
  addEventListener("resize", resize);
  resize();

  const flakes = Array.from({ length: 60 }, () => ({
    x: Math.random(),
    y: Math.random() * innerHeight,
    r: Math.random() * 2 + 1,
    speed: Math.random() * 0.6 + 0.3
  }));

  (function fall() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,.7)";
    flakes.forEach(f => {
      f.y = f.y > canvas.height ? -5 : f.y + f.speed;
      ctx.beginPath();
      ctx.arc(f.x * canvas.width + Math.sin(f.y / 40) * 12, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(fall);
  })();
}

