# My Interactive Portfolio

A personal website built with HTML, CSS and JavaScript: an introduction, an interactive learning plan that saves its data, and a quiz with questions from an external API.

## How to run it

1. Download the repository (`git clone` or “Download ZIP” on GitHub) and unzip it.
2. Open `index.html` by double-clicking it (Chrome, Edge, Firefox or Safari).

No installation or server is needed. The data is kept in the browser's `localStorage`, so it is only visible in the same browser. An internet connection is only needed for the online topic of the Quiz page; everything else works without it.

## Pages

| Page | What it does |
|---|---|
| `index.html` (Plan) | Introduction and the interactive learning plan |
| `quiz.html` (Quiz) | Questions on JavaScript, Git and CSS, plus an online topic “Computers (online)” from Open Trivia DB |
| `stats.html` (Stats) | Work in progress: for now it is only a placeholder |

## Structure

```
My-Interactive-Portfolio/
├── index.html          # learning plan + introduction
├── quiz.html           # Quiz page
├── stats.html          # placeholder for statistics
├── styles/
│   ├── style.css       # shared styles, themes, menu, responsive layout
│   └── quiz.css        # styles used only by the Quiz page
├── scripts/
│   ├── theme-init.js   # applies the saved theme before the page is painted
│   ├── layout.js       # builds the shared header and menu on every page
│   ├── storage.js      # shared localStorage helpers (Store.read / Store.write)
│   ├── theme.js        # light/dark theme shared by all pages
│   ├── app.js          # learning plan: goals, filters, progress, deleting
│   ├── quiz-data.js    # the built-in questions
│   ├── trivia-api.js   # requests to Open Trivia DB and error handling
│   └── quiz.js         # logic of the Quiz page
├── docs/
│   ├── TESTS.md        # checks with expected and actual results
│   ├── REPORT.md       # short report
│   └── SOURCES.md      # sources, tools and use of AI
└── README.md
```

The scripts are not modules and are loaded with `defer` in a fixed order: `layout.js`, `storage.js`, `theme.js`, then the script of the page. `layout.js` creates the theme button, and `theme.js` and the other scripts rely on it and on `Store`.

## Main features

- **Learning plan:** add goals, mark them as completed and return them to active, delete a goal after confirmation.
- **Clear Completed:** deletes all completed goals at once after confirmation. The button is only visible when there are completed goals, and it is hidden with the “Active” filter.
- **Filters:** All / Active / Finished.
- **Progress:** total number, completed and percentage. The percentage is calculated over all goals, regardless of the filter, and is 0% for an empty list.
- **Saving:** goals, their state, the chosen theme and the quiz results are kept after reloading.
- **Validation:** empty goals, goals with only spaces and duplicates (ignoring upper/lower case and extra spaces) are not accepted. Errors are shown as a message.
- **Quiz:** choose a topic, one question at a time with feedback (✓ / ✗), a result, a review of the wrong answers and best scores.
- **External API:** the “Computers (online)” topic loads 5 questions from Open Trivia DB. A loading message is shown. Errors (no connection, rate limit, server error, bad reply, timeout) are shown as a clear message, and the built-in topics stay available. The API allows one request every 5 seconds per IP address, so the site keeps a pause between requests.
- **Security:** typed text and text from the API are shown with `textContent`, so it is never run as HTML.
- **Look and feel:** works on phone and computer; a shared menu; light and dark theme. Without a saved choice it follows the system theme.

## What to change where

- The text in the introduction: `index.html`
- Default learning goals: the `DEFAULT_GOALS` constant in `scripts/app.js` (loaded only on the first visit)
- Built-in quiz questions: `scripts/quiz-data.js`
- Category and number of questions from the API: the URL in `scripts/trivia-api.js`
- The menu: the `PAGES` array in `scripts/layout.js`
- Colors: the variables at the top of `styles/style.css`

## What is coming

- A Stats page with statistics about the goals and the quiz results
- A simple AI feature (for example, suggested learning goals)

## Sources

External API used: [Open Trivia DB](https://opentdb.com/), licensed CC BY-SA 4.0.

## Documentation

The checks, the report and the sources are in the `docs/` folder.
