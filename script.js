const gateScreen = document.getElementById("gateScreen");
const openGateBtn = document.getElementById("openGateBtn");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");
const shareBtn = document.getElementById("shareBtn");
const statusMsg = document.getElementById("statusMsg");

// الخميس 28 يناير 2027 الساعة 6 مساءً بتوقيت مصر
const weddingDate = new Date("2027-01-28T18:00:00+02:00").getTime();

function setStatus(text) {
  if (statusMsg) statusMsg.textContent = text;
}

function setMusicState(isPlaying) {
  if (musicIcon) musicIcon.textContent = isPlaying ? "Ⅱ" : "♫";
  if (musicText) musicText.textContent = isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى";
}

async function playMusic() {
  if (!music) return;
  try {
    await music.play();
    setMusicState(true);
    setStatus("");
  } catch (_) {
    setMusicState(false);
    setStatus("تأكد من وجود ملف music.mp3 في نفس مجلد الموقع ثم اضغط تشغيل الموسيقى.");
  }
}

openGateBtn?.addEventListener("click", async () => {
  if (gateScreen.classList.contains("opened")) return;
  gateScreen.classList.add("opened");
  invitation.classList.remove("hidden");
  await playMusic();

  setTimeout(() => {
    gateScreen.classList.add("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1200);
});

musicToggle?.addEventListener("click", async () => {
  if (!music) return;
  if (music.paused) {
    await playMusic();
  } else {
    music.pause();
    setMusicState(false);
  }
});

shareBtn?.addEventListener("click", async () => {
  const shareData = {
    title: "دعوة زفاف فادي ومارينا",
    text: "دعوة زفاف فادي ومارينا — الخميس 28 يناير 2027 الساعة 6 مساءً",
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      setStatus("تمت مشاركة الدعوة.");
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("تم نسخ رابط الدعوة.");
    }
  } catch (_) {
    setStatus("يمكنك نسخ الرابط من شريط العنوان في المتصفح.");
  }
});

function updateCountdown() {
  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;
  const distance = weddingDate - Date.now();
  if (distance <= 0) {
    countdownEl.innerHTML = "<p>النهارده يوم فرحتنا! ❤️</p>";
    return;
  }
  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance / 3600000) % 24),
    Math.floor((distance / 60000) % 60),
    Math.floor((distance / 1000) % 60)
  ];
  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(values[i]).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
