# 🧠 Smart Flashcard AI  
### Learn smarter, not harder.

Most students reread notes.  
This app turns any PDF into **active recall flashcards** and uses **spaced repetition** to help you *actually remember* what you study.

---

## ✨ What makes this different?

Instead of just displaying content, this system:
- 🧠 Converts passive material → active questions  
- 🔁 Prioritizes weak concepts automatically  
- 📈 Tracks learning progress over time  
- ⚡ Works even without AI (fallback engine)

---

## 🔥 Core Features

- 📄 Upload any PDF (notes, resume, textbook, etc.)
- 🎯 Instant flashcard generation
- 🔄 Click to flip (Question ↔ Answer)
- 👍 Easy / Hard classification
- ⏳ Spaced repetition scheduling
- 📊 Progress tracking with visual feedback
- 💾 Persistent learning (localStorage)

---

## 🧠 How it works

1. **PDF Ingestion**
   - Extracts text using `pdf-parse`

2. **Flashcard Generation**
   - Uses Gemini API (when available)
   - Falls back to rule-based smart parsing

3. **Active Recall**
   - Questions shown first → user thinks → then flips

4. **Spaced Repetition**
   - Easy → delayed review  
   - Hard → frequent review  

---

## 🛠 Tech Stack

| Layer      | Tech Used |
|------------|----------|
| Frontend   | HTML, CSS, JavaScript |
| Backend    | Node.js, Express |
| AI Layer   | Google Gemini API |
| Storage    | Browser localStorage |

---

## ▶️ Run Locally

