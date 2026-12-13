# My Interactive Portfolio

A personal portfolio built with plain HTML, CSS and JavaScript (no frameworks). It combines an introduction with three working tools: an interactive learning plan with AI-suggested goals, a quiz that uses an external API, and a statistics page that summarises the user's progress.

- **Live site:** https://nikola-interactive-portfolio.netlify.app
- **Source code:** https://github.com/Kol3nceto/My-Interactive-Portfolio

## Quick tour for reviewers

| Page | What to try |
|---|---|
| **Plan** (`index.html`) | Add, complete, filter and delete goals. Type a topic under *Goal suggestions* and press *Suggest goals* to get AI-generated goals, then add one to the plan. |
| **Quiz** (`quiz.html`) | Pick a built-in topic (JavaScript, Git, CSS) or *Computers (online)*, which loads questions from the Open Trivia DB API. |
| **Stats** (`stats.html`) | Shows goal progress and quiz results per topic, with a chart of the latest rounds. Play a quiz round first to see data. |

Everything is saved in the browser's `localStorage`, so each visitor sees only their own data.

## Features

**Learning plan**
- Add goals, mark them as completed or active, delete one goal or all completed goals (both ask for confirmation).
- Filters (All / Active / Finished). The progress counters always use all goals, regardless of the filter.
- Validation: empty input, only spaces and duplicates (ignoring case and extra spaces) are rejected with a visible message.
- Goals, their state and the theme persist after a reload. Default goals are created only on the first visit.

**AI goal suggestions**
- The visitor enters a topic and receives up to four suggested goals, each with a first step. Suggestions are only added to the plan when the visitor presses *Add*, and the normal duplicate and empty checks still apply.
- The browser never sees the API key. It calls a serverless function (`netlify/functions/suggest.js`), which calls the AI service (Groq, model `openai/gpt-oss-20b`) and returns only validated `{goal, firstStep}` items.
- If the AI is unavailable, slow or out of quota, the page shows built-in suggestions that are clearly labelled “(not AI)”.

**Quiz with an external REST API**
- One question at a time, instant feedback (✓ / ✗, not colour alone), a progress bar, a review of wrong answers and best scores per topic.
- *Computers (online)* loads five questions from [Open Trivia DB](https://opentdb.com/) (CC BY-SA 4.0). A loading message is shown, and errors (no connection, rate limit, server error, unreadable or unexpected reply, timeout) are explained in plain words while the built-in topics stay available. The code keeps the 5-second pause the API requires.

**Stats**
- Goals finished and completion percentage, a table with rounds, best score and average per quiz topic, and a bar chart of the last ten rounds. Corrupted saved data is ignored instead of breaking the page.

**Design and accessibility**
- A “study workbook” look: graph-paper background, ink outlines, one cobalt accent colour and a highlighter for the key sentence. A tab rail on wide screens and a bottom tab bar on phones.
- Light and dark themes, shared by all pages; the system theme is followed until the visitor chooses one.
- Semantic HTML, labelled controls, visible keyboard focus, `aria-live` messages and reduced-motion support.
- Headings use Bricolage Grotesque and text uses Hanken Grotesk, loaded from Google Fonts. System fonts are used if they cannot load.

## Security and privacy

- **No secrets in the repository or the browser.** The AI key is stored only in Netlify's environment settings (or in a local `.env` file, which is listed in `.gitignore`). `.env.example` shows the required variable without a value.
- **Safe rendering.** All text typed by the visitor or received from the quiz API and the AI is inserted with `textContent`, never as HTML.
- **Protection of the free AI quota.** The function accepts at most 10 requests per visitor per minute, rejects requests over 5000 characters, shortens the topic to 80 characters, and tells the AI to treat the topic as data, not as instructions. The browser also waits 3 seconds between requests.
- **No tracking.** Data stays in the visitor's browser. The only third-party requests are Google Fonts, Open Trivia DB (quiz) and, through the server function, Groq (suggestions).

## Project structure

```
My-Interactive-Portfolio/
├── index.html  quiz.html  stats.html
├── styles/
│   ├── style.css      # design tokens (colours, fonts), layout, shared components, themes
│   ├── ai.css         # goal suggestions
│   ├── quiz.css       # quiz page
│   └── stats.css      # stats page
├── scripts/
│   ├── theme-init.js  # applies the saved theme before first paint (no flash)
│   ├── layout.js      # builds the shared header, navigation and icons on every page
│   ├── storage.js     # guarded localStorage helpers
│   ├── theme.js       # light/dark toggle
│   ├── app.js         # learning plan: state, rendering, validation, deleting
│   ├── ai-suggest.js  # asks the AI function; built-in fallback suggestions
│   ├── quiz-data.js   # built-in questions
│   ├── trivia-api.js  # Open Trivia DB requests and error handling
│   ├── quiz.js        # quiz logic and results
│   └── stats.js       # reads saved goals and results, renders the stats page
├── netlify/functions/suggest.js   # the only code that sees the API key
├── netlify.toml  .env.example  .gitignore
├── tests/                         # see “Testing”
└── docs/                          # TESTS.md, REPORT.md, SOURCES.md
```

HTML, CSS and JavaScript are kept in separate files. The scripts are classic (non-module) scripts loaded with `defer` in a fixed order: `layout.js`, `storage.js`, `theme.js`, then the page's own script. `layout.js` creates the theme button, which `theme.js` relies on.

## Running it locally

**Without the AI:** download the repository and open `index.html` in a browser. No installation is needed. The quiz's online topic needs an internet connection.

**With the AI:** the key must stay on a server, so run the site through the Netlify CLI.

1. Create a free key (no card) at <https://console.groq.com/keys>.
2. Copy `.env.example` to `.env` and put the key after `GROQ_API_KEY=`.
3. Install the CLI with `npm install -g netlify-cli`, run `netlify dev` in the project folder and open `http://localhost:8888`.

## Deployment

The site is deployed on Netlify from this GitHub repository and rebuilds on every push to `main`. No build command is needed: `netlify.toml` sets the publish folder and the functions folder. The only configuration is the environment variable `GROQ_API_KEY`, set in *Site configuration → Environment variables*.

## Testing

Detailed checks with steps, expected and actual results are in [`docs/TESTS.md`](docs/TESTS.md).

```
node tests/suggest.test.js          # the serverless function, with a fake AI (no key or internet needed)
python3 tests/ai_browser_checks.py  # browser checks of the suggestions (Playwright + Chromium, AI mocked)
```

The learning plan, quiz and stats were checked with an earlier automated run (41 checks) and by hand; the AI feature was also tried by hand with a real key. `docs/TESTS.md` lists what was automated, what was checked by hand and what is still unchecked (for example, other browsers and screen readers).

## Known limitations

- The free AI quota is limited. When it runs out, visitors still get the built-in suggestions marked “(not AI)”.
- Goals cannot be edited after they are created, only completed or deleted.
- The request limit of the AI function is kept in memory, so it resets when the hosting platform restarts the function.
- Data lives in one browser only; there are no accounts.

## Documentation and credits

- [`docs/REPORT.md`](docs/REPORT.md): what was difficult, how each problem was solved and what is unfinished.
- [`docs/SOURCES.md`](docs/SOURCES.md): the tools used, exactly where AI assistance was used and how each result was checked, plus documentation links.
- Quiz questions: [Open Trivia DB](https://opentdb.com/), licensed CC BY-SA 4.0. Suggestions: [Groq](https://console.groq.com/). Fonts: Bricolage Grotesque and Hanken Grotesk (Google Fonts, open font licence).
