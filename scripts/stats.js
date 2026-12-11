// Stats page: reads the goals and quiz results saved by the other pages.
// Needs storage.js (Store) to load first. It only reads, it never changes data.
(() => {
  "use strict";

  const GOALS_KEY = "portfolio.goals.v1";
  const QUIZ_KEY = "portfolio.quiz.v1";
  const RECENT_ROUNDS = 10;

  const $ = (id) => document.getElementById(id);

  /* ---------- Helpers ---------- */

  /** Saved data can be missing or broken: always give back a clean array. */
  const loadList = (key, isValid) => {
    const data = Store.readJson(key);
    return Array.isArray(data) ? data.filter(isValid) : [];
  };

  const percentOf = (part, total) =>
    total === 0 ? 0 : Math.round((part / total) * 100);

  const createCell = (text) => {
    const cell = document.createElement("td");
    cell.textContent = text; // textContent: never run saved text as HTML
    return cell;
  };

  /* ---------- Goals ---------- */

  const renderGoals = () => {
    const goals = loadList(GOALS_KEY, (g) => g && typeof g.text === "string");
    const total = goals.length;
    const done = goals.filter((g) => g.done === true).length;
    const percent = percentOf(done, total);

    $("goals-content").hidden = total === 0;
    $("goals-empty").hidden = total !== 0;

    $("goal-total").textContent = total;
    $("goal-done").textContent = done;
    $("goal-percent").textContent = `${percent}%`;
    $("goal-fill").style.width = `${percent}%`;
  };

  /* ---------- Quiz results ---------- */

  const renderTopicTable = (results) => {
    const topics = [...new Set(results.map((r) => r.topic))];

    const rows = topics.map((topic) => {
      const mine = results.filter((r) => r.topic === topic);
      const best = mine.reduce((a, b) =>
        b.score / b.total > a.score / a.total ? b : a
      );
      const average = Math.round(
        mine.reduce((sum, r) => sum + percentOf(r.score, r.total), 0) /
          mine.length
      );

      const row = document.createElement("tr");
      row.append(
        createCell(topic),
        createCell(mine.length),
        createCell(`${best.score}/${best.total}`),
        createCell(`${average}%`)
      );
      return row;
    });

    $("topic-rows").replaceChildren(...rows);
  };

  const renderChart = (results) => {
    const recent = results.slice(-RECENT_ROUNDS);

    const columns = recent.map((r) => {
      const percent = percentOf(r.score, r.total);

      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = `${r.score}/${r.total}`;

      const bar = document.createElement("div");
      bar.className = "bar";
      bar.style.height = `${Math.max(percent, 3)}%`; // zero still shows a stub

      const column = document.createElement("div");
      column.className = "bar-col";
      column.title = `${r.topic}: ${r.score}/${r.total}`;
      column.append(label, bar);
      return column;
    });

    const chart = $("chart");
    chart.replaceChildren(...columns);
    chart.setAttribute(
      "aria-label",
      "Bar chart of the last quiz rounds: " +
        recent.map((r) => `${r.topic} ${r.score} out of ${r.total}`).join(", ")
    );
  };

  const renderQuiz = () => {
    const results = loadList(
      QUIZ_KEY,
      (r) =>
        r &&
        typeof r.topic === "string" &&
        Number.isFinite(r.score) &&
        Number.isFinite(r.total) &&
        r.total > 0
    );

    $("quiz-content").hidden = results.length === 0;
    $("quiz-empty").hidden = results.length !== 0;
    if (results.length === 0) return;

    renderTopicTable(results);
    renderChart(results);
  };

  /* ---------- Init ---------- */

  renderGoals();
  renderQuiz();
})();
