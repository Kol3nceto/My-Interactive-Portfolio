// Quiz page: choose a topic, answer questions one by one, see the result.
// Needs storage.js (Store) and quiz-data.js (QUIZ_TOPICS) to load first.
(() => {
  "use strict";

  const RESULTS_KEY = "portfolio.quiz.v1";
  const QUESTIONS_PER_ROUND = 5;

  const $ = (id) => document.getElementById(id);

  const startBox = $("quiz-start");
  const topicButtons = $("topic-buttons");
  const questionBox = $("quiz-question");
  const resultBox = $("quiz-result");
  const progressText = $("quiz-progress");
  const questionText = $("question-text");
  const answersBox = $("answers");
  const feedback = $("feedback");
  const nextButton = $("next-btn");
  const resultText = $("result-text");
  const review = $("review");
  const wrongList = $("wrong-list");
  const againButton = $("again-btn");
  const menuButton = $("menu-btn");
  const bestScores = $("best-scores");

  /* ---------- State ---------- */

  let topic = "";
  let questions = [];
  let index = 0;
  let score = 0;
  let wrongQuestions = [];
  let answered = false;

  /* ---------- Helpers ---------- */

  /** Returns a shuffled copy (Fisher-Yates). */
  const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const loadResults = () => {
    try {
      const data = JSON.parse(Store.read(RESULTS_KEY));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const saveResult = () => {
    const results = loadResults();
    results.push({
      topic,
      score,
      total: questions.length,
      date: new Date().toISOString(),
    });
    Store.write(RESULTS_KEY, JSON.stringify(results.slice(-50)));
  };

  const showScreen = (name) => {
    startBox.hidden = name !== "start";
    questionBox.hidden = name !== "question";
    resultBox.hidden = name !== "result";
  };

  /* ---------- Rendering ---------- */

  const renderBestScores = () => {
    const results = loadResults();
    const lines = Object.keys(QUIZ_TOPICS)
      .map((name) => {
        const mine = results.filter((r) => r.topic === name);
        if (mine.length === 0) return null;
        const best = mine.reduce((a, b) =>
          b.score / b.total > a.score / a.total ? b : a
        );
        return `${name} ${best.score}/${best.total}`;
      })
      .filter(Boolean);

    bestScores.textContent =
      lines.length > 0 ? `Best scores: ${lines.join(" · ")}` : "";
  };

  const createAnswerButton = (option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = option.text; // textContent: never run text as HTML
    button.dataset.correct = String(option.correct);
    button.addEventListener("click", () => chooseAnswer(button, option));
    return button;
  };

  const showQuestion = () => {
    const current = questions[index];
    answered = false;

    progressText.textContent = `${topic} – question ${index + 1} of ${questions.length}`;
    questionText.textContent = current.question;
    feedback.textContent = "";
    nextButton.hidden = true;

    const options = current.options.map((text, i) => ({
      text,
      correct: i === current.answer,
    }));
    answersBox.replaceChildren(...shuffle(options).map(createAnswerButton));

    showScreen("question");
  };

  const showResult = () => {
    saveResult();
    renderBestScores();

    resultText.textContent = `You scored ${score} out of ${questions.length} in ${topic}.`;

    wrongList.replaceChildren(
      ...wrongQuestions.map((q) => {
        const item = document.createElement("li");
        item.textContent = `${q.question} – ${q.options[q.answer]}`;
        return item;
      })
    );
    review.hidden = wrongQuestions.length === 0;

    showScreen("result");
  };

  /* ---------- Actions ---------- */

  const startQuiz = (name) => {
    topic = name;
    questions = shuffle(QUIZ_TOPICS[name]).slice(0, QUESTIONS_PER_ROUND);
    index = 0;
    score = 0;
    wrongQuestions = [];
    showQuestion();
  };

  const chooseAnswer = (button, option) => {
    if (answered) return;
    answered = true;

    [...answersBox.children].forEach((b) => {
      b.disabled = true;
      if (b.dataset.correct === "true") b.classList.add("is-correct");
    });

    if (option.correct) {
      score++;
      feedback.textContent = "Correct!";
    } else {
      button.classList.add("is-wrong");
      wrongQuestions.push(questions[index]);
      feedback.textContent = "Not quite – the correct answer is marked with ✓.";
    }

    nextButton.textContent =
      index === questions.length - 1 ? "See result" : "Next";
    nextButton.hidden = false;
    nextButton.focus();
  };

  const goNext = () => {
    index++;
    if (index < questions.length) showQuestion();
    else showResult();
  };

  /* ---------- Events and init ---------- */

  nextButton.addEventListener("click", goNext);
  againButton.addEventListener("click", () => startQuiz(topic));
  menuButton.addEventListener("click", () => showScreen("start"));

  Object.keys(QUIZ_TOPICS).forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = name;
    button.addEventListener("click", () => startQuiz(name));
    topicButtons.appendChild(button);
  });

  renderBestScores();
  showScreen("start");
})();
