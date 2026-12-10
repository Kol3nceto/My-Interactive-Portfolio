// Loads quiz questions from the Open Trivia DB REST API (no API key needed).
// Rules of the API: max 1 request per IP every 5 seconds; the answer is JSON
// with a "response_code" (0 = OK, 1 = no results, 5 = rate limit).
// Questions are licensed CC BY-SA 4.0, so quiz.html credits the source.
const TriviaApi = (() => {
  "use strict";

  // category=18 is "Science: Computers". encode=url3986 avoids HTML entities
  // (like &quot;) in the text; we decode it with decodeURIComponent below.
  const URL =
    "https://opentdb.com/api.php?amount=5&category=18&type=multiple&encode=url3986";
  const TIMEOUT_MS = 8000;
  const MIN_GAP_MS = 5000;

  let lastRequestAt = 0;

  /** An error whose message is safe and friendly enough to show to the user. */
  class TriviaError extends Error {}

  /** Turns one API item into the same format as the built-in questions. */
  const toQuestion = (item) => {
    const correct = decodeURIComponent(item.correct_answer);
    const wrong = item.incorrect_answers.map((a) => decodeURIComponent(a));
    if (wrong.length === 0) throw new Error("No wrong answers");

    return {
      question: decodeURIComponent(item.question),
      options: [...wrong, correct],
      answer: wrong.length, // the correct answer is the last option
    };
  };

  const fetchQuestions = async () => {
    // Don't even ask the server if we already know it would refuse.
    const waitMs = lastRequestAt + MIN_GAP_MS - Date.now();
    if (waitMs > 0) {
      throw new TriviaError(
        `Please wait ${Math.ceil(waitMs / 1000)} seconds before loading again.`
      );
    }
    lastRequestAt = Date.now();

    let response;
    try {
      response = await fetch(URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    } catch (error) {
      throw new TriviaError(
        error.name === "TimeoutError"
          ? "The server took too long to answer."
          : "Could not reach the server. Check your internet connection."
      );
    }

    if (response.status === 429) {
      throw new TriviaError("Too many requests. Wait a few seconds and try again.");
    }
    if (!response.ok) {
      throw new TriviaError(`The server returned an error (${response.status}).`);
    }

    let data;
    try {
      data = await response.json();
    } catch {
      throw new TriviaError("The server sent an answer that could not be read.");
    }

    if (data.response_code === 5) {
      throw new TriviaError("Too many requests. Wait a few seconds and try again.");
    }
    if (
      data.response_code !== 0 ||
      !Array.isArray(data.results) ||
      data.results.length === 0
    ) {
      throw new TriviaError("No questions were available. Try again later.");
    }

    try {
      return data.results.map(toQuestion);
    } catch {
      throw new TriviaError("The questions had an unexpected format.");
    }
  };

  return { fetchQuestions, TriviaError };
})();
