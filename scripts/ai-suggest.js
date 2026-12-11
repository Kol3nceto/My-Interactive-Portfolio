// Goal suggestions on the Plan page.
// 1) Tries the AI (a serverless function that holds the API key).
// 2) If that is not available, shows clearly labelled built-in suggestions.
// Needs storage.js (Store). Goals are added through app.js (see the event below).
(() => {
  "use strict";

  const ENDPOINT = "/.netlify/functions/suggest";
  const GOALS_KEY = "portfolio.goals.v1";
  const TIMEOUT_MS = 12000;
  const MIN_GAP_MS = 3000; // keeps accidental double clicks from costing money

  const $ = (id) => document.getElementById(id);
  const form = $("ai-form");
  const input = $("ai-topic");
  const status = $("ai-status");
  const list = $("ai-list");
  if (!form) return;

  let lastRequestAt = 0;
  let busy = false;

  /* ---------- Built-in suggestions (NOT AI): used when the AI is unavailable ---------- */

  const BUILT_IN = {
    javascript: [
      { goal: "Practice JavaScript arrays", firstStep: "Solve 5 small array exercises with map and filter." },
      { goal: "Learn DOM events", firstStep: "Make a button that changes the text of a heading." },
      { goal: "Build a tiny app with localStorage", firstStep: "Save and load a list of notes." },
    ],
    git: [
      { goal: "Learn the commit workflow", firstStep: "Make 3 small commits with clear messages." },
      { goal: "Learn branches", firstStep: "Create a branch, change a file and merge it back." },
    ],
    css: [
      { goal: "Master Flexbox", firstStep: "Rebuild a navigation bar using only Flexbox." },
      { goal: "Learn CSS Grid", firstStep: "Lay out a photo gallery with grid-template-columns." },
    ],
    html: [
      { goal: "Learn semantic HTML", firstStep: "Rewrite a page using header, nav, main and footer." },
      { goal: "Build an accessible form", firstStep: "Add labels and error messages to a contact form." },
    ],
  };

  const builtInFor = (topic) => {
    const key = Object.keys(BUILT_IN).find((k) => topic.toLowerCase().includes(k));
    if (key) return BUILT_IN[key];
    return [
      { goal: `Learn the basics of ${topic}`, firstStep: "Read a beginner guide and write down 5 key terms." },
      { goal: `Build a small project about ${topic}`, firstStep: "Pick one tiny idea and finish it in a weekend." },
      { goal: `Explain ${topic} to someone else`, firstStep: "Write a one-page summary in your own words." },
    ];
  };

  /* ---------- Asking the AI ---------- */

  const savedGoalTexts = () => {
    const data = Store.readJson(GOALS_KEY);
    if (!Array.isArray(data)) return [];
    return data.map((g) => g && g.text).filter((t) => typeof t === "string").slice(0, 20);
  };

  /** Returns a list of {goal, firstStep}. Throws an Error with a friendly message. */
  const askAi = async (topic) => {
    let response;
    try {
      response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, existingGoals: savedGoalTexts() }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (error) {
      throw new Error(
        error.name === "TimeoutError" ? "The AI took too long." : "The AI service could not be reached."
      );
    }
    if (!response.ok) throw new Error("The AI service is not available right now.");

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error("The AI sent an answer that could not be read.");
    }

    const items = Array.isArray(data.suggestions) ? data.suggestions : [];
    const valid = items.filter(
      (s) => s && typeof s.goal === "string" && s.goal.trim() && typeof s.firstStep === "string"
    );
    if (valid.length === 0) throw new Error("The AI answer could not be used.");
    return valid.slice(0, 5);
  };

  /* ---------- Rendering ---------- */

  const setStatus = (text) => {
    status.textContent = text;
  };

  const addSuggestion = (suggestion, button) => {
    // app.js owns the goals list, so we ask it to add the goal. It applies the
    // same checks as the normal form (no empty goals, no duplicates).
    document.dispatchEvent(
      new CustomEvent("suggestion:add", {
        detail: {
          text: suggestion.goal,
          done: (added) => {
            if (added) {
              button.textContent = "Added ✓";
              button.disabled = true;
            } else {
              setStatus("That goal is already in your plan.");
            }
          },
        },
      })
    );
  };

  const renderSuggestions = (suggestions) => {
    const items = suggestions.map((suggestion) => {
      const text = document.createElement("span");
      text.className = "suggestion-text";
      text.textContent = suggestion.goal; // textContent: never run text as HTML

      const step = document.createElement("span");
      step.className = "suggestion-step muted";
      step.textContent = `First step: ${suggestion.firstStep}`;
      text.append(step);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn";
      button.textContent = "Add";
      button.setAttribute("aria-label", `Add goal: ${suggestion.goal}`);
      button.addEventListener("click", () => addSuggestion(suggestion, button));

      const item = document.createElement("li");
      item.append(text, button);
      return item;
    });
    list.replaceChildren(...items);
  };

  /* ---------- Form ---------- */

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;

    const topic = input.value.trim().replace(/\s+/g, " ");
    if (topic.length < 2) {
      setStatus("Please type a topic you want to learn.");
      return;
    }

    const wait = lastRequestAt + MIN_GAP_MS - Date.now();
    if (wait > 0) {
      setStatus(`Please wait ${Math.ceil(wait / 1000)} seconds.`);
      return;
    }
    lastRequestAt = Date.now();

    busy = true;
    form.querySelector("button").disabled = true;
    list.replaceChildren();
    setStatus("Thinking…");

    try {
      renderSuggestions(await askAi(topic));
      setStatus("Suggestions generated by AI. Review them before adding.");
    } catch (error) {
      renderSuggestions(builtInFor(topic));
      setStatus(`${error.message} Showing built-in suggestions instead (not AI).`);
    } finally {
      busy = false;
      form.querySelector("button").disabled = false;
    }
  });

  input.addEventListener("input", () => setStatus(""));
})();
