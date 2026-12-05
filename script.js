const hintBtn = document.querySelector("#hint-btn");
const answerBtn = document.querySelector("#answer-btn");
const message = document.querySelector("#message");
const correct = document.querySelector("#correct");

hintBtn.addEventListener("click", () => {
  message.textContent = "У этого тега есть атрибут href";
});

answerBtn.addEventListener("click", () => {
  message.textContent = "Правильный ответ: <a>";
  correct.classList.add("correct");
  hintBtn.disabled = true;
  answerBtn.disabled = true;
});