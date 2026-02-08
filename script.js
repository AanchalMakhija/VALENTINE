const yes = document.getElementById("yes");
const no = document.getElementById("no");
const noMsg = document.getElementById("noMsg");
const valentine = document.getElementById("valentinePage");
const cards = document.getElementById("cardsPage");
const heartsBox = document.getElementById("hearts");
const music = document.getElementById("bgMusic");

let yesScale = 1;

/* ---------- NO CLICK ---------- */
no.addEventListener("click", () => {
  // message dikhe
  noMsg.classList.add("show");

  // NO bhaage
  const x = Math.random() * 180 - 90;
  const y = Math.random() * 60 - 30;
  no.style.transform = `translate(${x}px, ${y}px)`;

  // YES bada hota jaye
  yesScale += 0.15;
  yes.style.transform = `scale(${yesScale})`;
});

/* ---------- YES CLICK ---------- */
yes.addEventListener("click", () => {

  /* slide + dissolve */
  valentine.classList.add("hide");
  cards.classList.add("show");

  /* hearts start */
  heartsBox.innerHTML = "";
  for (let i = 0; i < 80; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    h.style.left = Math.random() * 100 + "vw";
    heartsBox.appendChild(h);
  }

  /* 🎵 MUSIC (smooth fade-in) */
  music.currentTime = 0;
  music.volume = 0;
  music.play();

  let v = 0;
  const fadeIn = setInterval(() => {
    if (v < 0.6) {
      v += 0.05;
      music.volume = v;
    } else {
      clearInterval(fadeIn);
    }
  }, 200);
});
