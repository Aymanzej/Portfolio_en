const sections = document.querySelectorAll("section");
const typedIntro = document.getElementById("typed-intro");

const messages = [
  "Welcome to my portfolio.",
  "My name is Ayman ZEJLI, I'm 22 years old.",
  "Student at Polytech Clermont-Ferrand, majoring in Mathematical Engineering and Data Science.",
  "Passionate about Artificial Intelligence and data analysis, especially in the field of sports – football.",
  "Feel free to explore my background, my projects, and get in touch."
];

let charIndex = 0;
let msgIndex = 0;

function typeText() {
  if (msgIndex >= messages.length) {
    typedIntro.textContent = "";
    msgIndex = 0;
  }
  if (charIndex < messages[msgIndex].length) {
    typedIntro.textContent += messages[msgIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 50);
  } else {
    setTimeout(() => {
      charIndex = 0;
      typedIntro.textContent = "";
      msgIndex++;
      typeText();
    }, 1500);
  }
}

const downloadBtn = document.getElementById('download-report-btn');
const modal = document.getElementById('download-modal');
const closeBtn = document.getElementById('close-modal');

downloadBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', e => {
  if(e.target === modal) {
    modal.style.display = 'none';
  }
});

function showSection(id) {
  sections.forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.onload = () => {
  showSection("about");
  typeText();
};

function sendMessage(e) {
  e.preventDefault();
  alert("📩 Thank you for your message!");
}
