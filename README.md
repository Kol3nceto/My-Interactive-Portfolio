# My Interactive Portfolio

A personal website built with HTML, CSS and JavaScript: an introduction, an interactive learning plan that saves its data, AI-suggested learning goals, a quiz with questions from an external API and a statistics page.

## How to run it

1. Download the repository (`git clone` or “Download ZIP” on GitHub) and unzip it.
2. Open `index.html` by double-clicking it (Chrome, Edge, Firefox or Safari).

No installation or server is needed for the plan, the quiz and the stats. The data is kept in the browser's `localStorage`, so it is only visible in the same browser. An internet connection is only needed for the online topic of the Quiz page.

### Running the AI suggestions

The AI needs a secret API key, so it cannot work from a double-clicked file. It runs through a small server function:

1. Create a free key (no card) at <https://console.groq.com/keys>.
2. Copy `.env.example` to `.env` and put the key after `GROQ_API_KEY=`. The file `.env` is in `.gitignore` and is never uploaded.
3. Install the [Netlify CLI](https://docs.netlify.com/cli/get-started/) (`npm install -g netlify-cli`), run `netlify dev` in the project folder and open `http://localhost:8888`.
4. To put the site online, follow “Publishing the site” below.

Without the key, or when the page is opened as a plain file, the suggestions section still works: it shows clearly labelled **built-in suggestions (not AI)**.

## Publishing the site (so the AI works for everyone)

1. Push the project to a GitHub repository. Check with `git status` that `.env` is **not** listed.
2. In [Netlify](https://app.netlify.com/) choose *Add new site → Import an existing project*, connect GitHub and select the repository. Leave the build command empty; `netlify.toml` already sets the publish folder (`.`) and the functions folder.
3. Before the first deploy open *Site configuration → Environment variables* and add `GROQ_API_KEY` with your key (and optionally `GROQ_MODEL`). Netlify keeps it on the server; visitors never see it.
4. Deploy, open the site address and try “Suggest goals”. If an environment variable was added after a deploy, trigger a new deploy so the function sees it.

To protect the free quota, the function allows at most 10 requests per visitor per minute and rejects requests larger than 5000 characters. The browser also waits 3 seconds between requests. If the AI is unavailable or the limit is reached, visitors still get the built-in suggestions marked “(not AI)”.

## Pages

| Page | What it does |
|---|---|
| `index.html` (Plan) | Introduction and the interactive learning plan |
| `quiz.html` (Quiz) | Questions on JavaScript, Git and CSS, plus an online topic “Computers (online)” from Open Trivia DB |
| `stats.html` (Stats) | Goal progress, quiz results per topic and a bar chart of the last rounds |

## Structure

```
My-Interactive-Portfolio/
├── index.html          # learning plan + introduction
├── quiz.html           # Quiz page
├── stats.html          # placeholder for statistics
├── styles/
│   ├── style.css       # shared styles, themes, menu, responsive layout
│   ├── quiz.css        # styles used only by the Quiz page
│   ├── stats.css       # styles used only by the Stats page
│   └── ai.css          # styles of the goal suggestions
├── scripts/
│   ├── theme-init.js   # applies the saved theme before the page is painted
│   ├── layout.js       # builds the shared header and menu on every page
│   ├── storage.js      # shared localStorage helpers (Store.read / Store.write)
│   ├── theme.js        # light/dark theme shared by all pages
│   ├── app.js          # learning plan: goals, filters, progress, deleting
│   ├── quiz-data.js    # the built-in questions
│   ├── trivia-api.js   # requests to Open Trivia DB and error handling
│   ├── quiz.js         # logic of the Quiz page
│   ├── stats.js        # the Stats page: reads saved goals and quiz results
│   └── ai-suggest.js   # asks the AI function; built-in suggestions as a fallback
├── netlify/functions/
│   └── suggest.js      # server function: the only code that sees the API key
├── tests/
│   ├── suggest.test.js        # tests of the function with a fake AI (Node)
│   └── ai_browser_checks.py   # browser checks of the suggestions (Playwright)
├── netlify.toml  .env.example  .gitignore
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
- **AI goal suggestions:** type a topic and get up to 4 suggested goals, each with a first step. You review them and press “Add”; the normal checks (no empty goals, no duplicates) still apply. The browser calls `/.netlify/functions/suggest`; that function asks the AI (Groq, model `openai/gpt-oss-20b`) and returns only validated `{goal, firstStep}` items. The browser has a timeout (12 s) and a pause of 3 s between requests. If the AI fails, built-in suggestions marked “(not AI)” are shown.
- **Stats:** goals finished and percentage, a table with rounds, best and average per quiz topic, and a bar chart of the last 10 rounds.
- **Security:** typed text, text from the API and text from the AI are shown with `textContent`, so it is never run as HTML. The API key exists only in `.env` (local) or in the Netlify settings, never in the browser code.
- **Look and feel:** a “study workbook” design: graph-paper background, ink outlines, sheets of paper for sections, one cobalt colour for actions and a highlighter for the key sentence. Headings use Bricolage Grotesque and text uses Hanken Grotesk (loaded from Google Fonts; system fonts are used if they cannot load). Wide screens get a tab rail on the left and phones get a tab bar at the bottom. The quiz is lettered like a test sheet with a progress bar, goals sit on ruled lines, and the progress bar is hatched. All colours, fonts and sizes are CSS variables at the top of `styles/style.css`. Light and dark themes (the system theme is followed until a choice is saved), visible keyboard focus and reduced-motion support.

## What to change where

- The text in the introduction: `index.html`
- Default learning goals: the `DEFAULT_GOALS` constant in `scripts/app.js` (loaded only on the first visit)
- Built-in quiz questions: `scripts/quiz-data.js`
- Category and number of questions from the API: the URL in `scripts/trivia-api.js`
- The AI model or the prompt: `netlify/functions/suggest.js` (the model can also be set with `GROQ_MODEL` in `.env` or in Netlify)
- The AI request limit: `MAX_REQUESTS` and `WINDOW_MS` in `netlify/functions/suggest.js`
- The menu: the `PAGES` array in `scripts/layout.js`
- Colors: the variables at the top of `styles/style.css`

## What is coming

- Editing the text of an existing goal
- A collapsible menu on phones

## Sources

External API used: [Open Trivia DB](https://opentdb.com/), licensed CC BY-SA 4.0. AI: [Groq](https://console.groq.com/) (free tier), called only from `netlify/functions/suggest.js`.

## Documentation

The checks, the report and the sources are in the `docs/` folder.
