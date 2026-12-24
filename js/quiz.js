// ============================================================
// QUIZ ENGINE
// ============================================================
function renderQuiz(questions, moduleId) {
  const area = document.getElementById("quizArea");
  area.innerHTML = questions.map((q, i) => `
    <div class="quiz-item" data-q="${i}">
      <p class="quiz-q">${i + 1}. ${q.q}</p>
      <div class="quiz-options">
        ${q.options.map((o, j) =>
          `<button class="quiz-opt" data-opt="${j}">${o}</button>`
        ).join("")}
      </div>
      <p class="quiz-feedback"></p>
    </div>
  `).join("");

  let correctCount = 0;
  area.querySelectorAll(".quiz-item").forEach(item => {
    const qIndex = Number(item.dataset.q);
    const q = questions[qIndex];
    item.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (item.dataset.answered) return;
        const opt = Number(btn.dataset.opt);
        const feedback = item.querySelector(".quiz-feedback");
        if (opt === q.answer) {
          btn.classList.add("correct");
          feedback.textContent = "✅ Correct!";
          feedback.style.color = "var(--success)";
          correctCount++;
        } else {
          btn.classList.add("wrong");
          feedback.textContent = `❌ Not quite. Hint: ${q.hint || "re-read the analogy."}`;
          feedback.style.color = "var(--fail)";
        }
        item.dataset.answered = "true";
        if (correctCount === questions.length) {
          markModuleComplete(moduleId);
        }
      });
    });
  });
}
