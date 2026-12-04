const letters = [
  {
    date: "2026-12-25",
    title: "Carta 1: El comienzo",
    content: "Aquí escribirás el texto de tu primera carta.",
    photo: "fotos/foto01.jpg"
  },
  {
    date: "2026-12-26",
    title: "Carta 2: Un recuerdo",
    content: "Aquí escribirás tu segunda carta.",
    photo: "fotos/foto02.jpg"
  },
  {
    date: "2026-12-27",
    title: "Carta 3: Lo que me haces sentir",
    content: "Aquí escribirás tu tercera carta.",
    photo: "fotos/foto03.jpg"
  },
  {
    date: "2026-12-28",
    title: "Carta 4",
    content: "Aquí escribirás tu cuarta carta.",
    photo: ""
  },
  {
    date: "2026-12-29",
    title: "Carta 5",
    content: "Aquí escribirás tu quinta carta.",
    photo: ""
  },
  {
    date: "2026-12-30",
    title: "Carta 6",
    content: "Aquí escribirás tu sexta carta.",
    photo: ""
  },
  {
    date: "2026-12-31",
    title: "Carta 7",
    content: "Aquí escribirás tu séptima carta.",
    photo: ""
  },
  {
    date: "2027-01-01",
    title: "Carta 8: Un nuevo año",
    content: "Aquí escribirás tu octava carta.",
    photo: ""
  },
  {
    date: "2027-01-02",
    title: "Carta 9",
    content: "Aquí escribirás tu novena carta.",
    photo: ""
  },
  {
    date: "2027-01-03",
    title: "Carta 10",
    content: "Aquí escribirás tu décima carta.",
    photo: ""
  },
  {
    date: "2027-01-04",
    title: "Carta 11",
    content: "Aquí escribirás tu undécima carta.",
    photo: ""
  },
  {
    date: "2027-01-05",
    title: "Carta 12: Antes del final",
    content: "Aquí escribirás tu última carta.",
    photo: ""
  }
];

const finalLetter = {
  title: "Para ti, Aimé",
  content: "Aquí escribirás tu sorpresa especial del Día de Reyes."
};

// Fecha local del dispositivo
function todayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const grid = document.getElementById("letter-grid");
const view = document.getElementById("letter-view");
const closeButton = document.getElementById("close-letter");

function renderLetters() {
  grid.innerHTML = "";

  letters.forEach((letter, index) => {
    const unlocked = todayString() >= letter.date;

    const button = document.createElement("button");
    button.className = "envelope";
    button.disabled = !unlocked;

    const icon = document.createElement("span");
    icon.className = "envelope-icon";
    icon.textContent = unlocked ? "✉️" : "🔒";

    const title = document.createElement("strong");
    title.textContent = `Carta ${index + 1}`;

    const status = document.createElement("small");
    status.textContent = unlocked
      ? "Abrir sobre"
      : `Disponible el ${letter.date.split("-").reverse().join("/")}`;

    button.append(icon, title, status);

    button.addEventListener("click", () => openLetter(index));
    grid.appendChild(button);
  });

  const finalButton = document.getElementById("final-button");
  const finalUnlocked = todayString() >= "2027-01-06";

  finalButton.disabled = !finalUnlocked;
  finalButton.textContent = finalUnlocked
    ? "Abrir mi última sorpresa ❤️"
    : "Todavía no es el momento";
}

function openLetter(index) {
  const letter = letters[index];

  if (todayString() < letter.date) return;

  document.getElementById("letter-date").textContent =
    letter.date.split("-").reverse().join("/");

  document.getElementById("letter-title").textContent =
    letter.title;

  document.getElementById("letter-content").textContent =
    letter.content;

  const photo = document.getElementById("letter-photo");

  if (letter.photo) {
    photo.src = letter.photo;
    photo.hidden = false;
  } else {
    photo.hidden = true;
    photo.removeAttribute("src");
  }

  view.hidden = false;
  view.scrollIntoView({ behavior: "smooth" });
}

closeButton.addEventListener("click", () => {
  view.hidden = true;
  document.getElementById("cartas").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("final-button")
  .addEventListener("click", () => {
    if (todayString() < "2027-01-06") return;

    const message = document.getElementById("final-message");
    message.textContent = finalLetter.content;
    message.hidden = false;
    message.scrollIntoView({ behavior: "smooth" });
  });

renderLetters();
