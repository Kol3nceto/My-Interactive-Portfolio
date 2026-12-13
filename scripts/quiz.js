// Quiz page: choose a topic, answer questions one by one, see the result.
// Needs storage.js (Store), quiz-data.js (QUIZ_TOPICS) and trivia-api.js
// (TriviaApi) to load first.
(() => {
  "use strict";

  const RESULTS_KEY = "portfolio.quiz.v1";
  const QUESTIONS_PER_ROUND = 5;
  const ONLINE_TOPIC = "Computers (online)";

  const $ = (id) => document.getElementById(id);

  const startBox = $("quiz-start");
  const topicButtons = $("topic-buttons");
  const status = $("quiz-status");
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
    const lines = [...new Set(results.map((r) => r.topic))]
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
    $("quiz-bar-fill").style.width = `${((index + 1) / questions.length) * 100}%`;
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

  const startQuiz = (name, loadedQuestions) => {
    topic = name;
    questions =
      loadedQuestions ||
      shuffle(QUIZ_TOPICS[name]).slice(0, QUESTIONS_PER_ROUND);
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

  const setStatus = (text) => {
    status.textContent = text;
  };

  const setTopicButtonsDisabled = (disabled) => {
    [...topicButtons.children].forEach((b) => {
      b.disabled = disabled;
    });
  };

  /** Loads questions from the API, with a loading message and error handling. */
  const startOnlineQuiz = async () => {
    showScreen("start"); // the status message lives on the start screen
    setStatus("Loading questions…");
    setTopicButtonsDisabled(true);

    try {
      const loaded = await TriviaApi.fetchQuestions();
      setStatus("");
      startQuiz(ONLINE_TOPIC, loaded);
    } catch (error) {
      const reason =
        error instanceof TriviaApi.TriviaError
          ? error.message
          : "Something went wrong.";
      setStatus(`${reason} You can still play the built-in topics.`);
    } finally {
      setTopicButtonsDisabled(false);
    }
  };

  /* ---------- Events and init ---------- */

  nextButton.addEventListener("click", goNext);
  againButton.addEventListener("click", () =>
    topic === ONLINE_TOPIC ? startOnlineQuiz() : startQuiz(topic)
  );
  menuButton.addEventListener("click", () => showScreen("start"));

  Object.keys(QUIZ_TOPICS).forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = name;
    button.addEventListener("click", () => startQuiz(name));
    topicButtons.appendChild(button);
  });

  const onlineButton = document.createElement("button");
  onlineButton.type = "button";
  onlineButton.className = "btn";
  onlineButton.textContent = "Computers (online)";
  onlineButton.addEventListener("click", startOnlineQuiz);
  topicButtons.appendChild(onlineButton);

  renderBestScores();
  showScreen("start");
})();
