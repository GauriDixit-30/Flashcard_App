// 🔹 Load saved progress
let progress = JSON.parse(localStorage.getItem("progress")) || [];

// 🔹 Upload PDF and get flashcards
async function uploadPDF() {
  const file = document.getElementById("pdfFile").files[0];

  if (!file) {
    alert("Please upload a PDF");
    return;
  }

  // Show file name
  document.getElementById("deckTitle").innerText = file.name;

  const formData = new FormData();
  formData.append("pdf", file);

  try {
    const res = await fetch("http://127.0.0.1:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    displayCards(data.flashcards || []);

  } catch (err) {
    alert("Error occurred");
    console.error(err);
  }
}

// 🔹 Display flashcards
function displayCards(cards) {
  const container = document.getElementById("cards");
  container.innerHTML = "";

  if (!cards || cards.length === 0) {
    container.innerHTML = "<p>No cards generated</p>";
    return;
  }

  const now = Date.now();

  let dueCards = cards.filter(card => {
  const data = progress[card.question];
  return !data || data.nextReview <= now;
});

// 🔥 Always show at least 5 cards
let visibleCards = dueCards.length >= 3
  ? dueCards
  : cards.slice(0, 5);

  visibleCards.forEach((card) => {
    const div = document.createElement("div");
    div.className = "card";

    let flipped = false;

    const content = document.createElement("p");
    content.innerText = card.question;

    // 🔹 Easy Button
    const easyBtn = document.createElement("button");
    easyBtn.innerText = "Easy";

    easyBtn.onclick = (e) => {
      e.stopPropagation();

      progress[card.question] = {
        level: (progress[card.question]?.level || 0) + 1,
        nextReview: Date.now() + 2 * 24 * 60 * 60 * 1000 // 2 days
      };

      localStorage.setItem("progress", JSON.stringify(progress));
      div.style.background = "#a5d6a7";
    };

    // 🔹 Hard Button
    const hardBtn = document.createElement("button");
    hardBtn.innerText = "Hard";

    hardBtn.onclick = (e) => {
      e.stopPropagation();

      progress[card.question] = {
        level: 0,
        nextReview: Date.now() + 10 * 60 * 1000 // 10 mins
      };

      localStorage.setItem("progress", JSON.stringify(progress));
      div.style.background = "#ef9a9a";
    };

    // 🔹 Flip card
    div.onclick = () => {
      flipped = !flipped;

      content.innerText = flipped
        ? card.answer.slice(0, 120) + "..."
        : card.question;
    };

    div.appendChild(content);
    div.appendChild(easyBtn);
    div.appendChild(hardBtn);

    container.appendChild(div);
  });

  // 🔹 Update progress text
  document.getElementById("progressText").innerText =
    `Showing ${visibleCards.length} cards`;

  // 🔹 Progress bar calculation
  let mastered = Object.values(progress).filter(p => p.level > 1).length;
  let total = cards.length;

  let percent = total ? (mastered / total) * 100 : 0;

  document.getElementById("progressBar").style.width = percent + "%";
}

// 🔹 Reset progress
function resetProgress() {
  localStorage.clear();
  alert("Progress Reset!");
  location.reload();
}