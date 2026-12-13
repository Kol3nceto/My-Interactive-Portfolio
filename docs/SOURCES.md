# Sources and tools used

## Tools

| Tool | What it was used for |
|---|---|
| Claude (AI assistant by Anthropic) | Programming and designing the site with HTML, CSS, JavaScript, explaining the code, reviewing my code, help with Git and GitHub, running the automated checks |
| Playwright (Python) and headless Chromium | Automated checks of the site (`docs/TESTS.md`) |
| Google Chrome browser | Opening and checking the site by hand |
| Visual Studio Code | Writing and editing the code |
| Git and GitHub | Versions of the code and uploading it to the repository |
| Open Trivia DB (opentdb.com) | The external REST API with questions for the Quiz page |
| Groq (console.groq.com), model `openai/gpt-oss-20b` | The free AI service that suggests learning goals, called only from `netlify/functions/suggest.js` |
| Netlify Functions and Netlify CLI (`netlify dev`) | Running the server function that keeps the API key secret |

## Use of AI

| Part | What the AI did | How the result was checked |
|---|---|---|
| Learning plan: HTML, CSS, JavaScript | Wrote the code according to the task | 41 automated checks in a real browser (`docs/TESTS.md`), 41 of 41 passed. The manual checks I did myself were checking the main requirements (such as accepting only unique goals and removing unnecessary extra spaces), and whether it works on my phone |
| Text of the introduction | Suggested a first draft based on the information I gave about myself | The final text in `index.html` was written and edited by me |
| Deleting several goals (“Clear Completed”) | Reviewed my code, pointed out the mistakes and wrote a corrected version | Automated checks T14–T20 and using it by hand in the browser |
| Several pages, shared menu, `layout.js`, `theme.js`, `storage.js` | Split the site into pages and shared scripts on top of my code | Automated checks T21–T25 and opening the three pages by hand. During the manual check I noticed the menu shifting, which was then fixed |
| Quiz page, questions and logic | Wrote the page, the questions and the scripts | Automated checks T26–T29. I reviewed the questions and answers for correctness |
| API requests (`trivia-api.js`) | Wrote the request code and the error handling | Automated checks T30–T40 with a mocked server |
| Git and GitHub | Explained the commands and helped with errors | Done by me; the result is visible in the repository history |
| README and documents in `docs/` | Wrote and updated them; the check results come from the run, not from assumptions | Compared with the actual code and the results of the script |

| Visual design (`styles/*.css`, `index.html`, `quiz.html`, `scripts/layout.js`) | Proposed and wrote the “study workbook” design: colours for light and dark themes, typography, the side rail and phone tab bar, the hero, the lettered quiz answers and the quiz progress bar; changed the HTML and the menu script to support it | Looked at the pages in light and dark theme at desktop and phone width; the 6 browser checks of the suggestions still pass. The fonts could not be loaded in the test environment (no internet), so the final typography has to be checked in a real browser |
| Request limit and publishing steps (`suggest.js`, README) | Wrote the per-visitor limit and the Netlify publishing instructions | `tests/suggest.test.js` (limit and size checks); the deployed site has to be tried by me |
| AI goal suggestions: `netlify/functions/suggest.js`, `ai-suggest.js`, `ai.css` | Wrote the server function (checking the input, the request to Groq, checking the answer) and the front end; helped me find why the first model name was refused and which model to use | `tests/suggest.test.js` (fake AI), `tests/ai_browser_checks.py` (T42–T47) and my own manual test with a real key: the suggestions appeared and could be added to the plan |

**What I can explain in my own words:** I have a general understanding of all of the code for the website at this point in time. 

## Sources

No specific web pages were cited when the site was created. The AI worked from its general knowledge of web standards. Documentation to read and verify the key techniques (I only keep what I have actually read):

- localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- `textContent` (showing text safely): https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
- The `<dialog>` element: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
- `prefers-color-scheme`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme

### External API: Open Trivia DB

- Official site and documentation (to check yourself): https://opentdb.com/ and https://opentdb.com/api_config.php
- License of the questions: CC BY-SA 4.0. The site shows the source and a link to it on the Quiz page.
- The limit of one request every 5 seconds per IP address and the reply codes (0 – success, 1 – no results, 5 – too many requests) were checked by the AI through summaries of the documentation, not directly on opentdb.com: https://apis.io/rate-limits/open-trivia/open-trivia-rate-limits/ and https://raw.githubusercontent.com/api-evangelist/open-trivia/refs/heads/main/rate-limits/open-trivia-rate-limits.yml
- The number of the “Science: Computers” category (18) should be checked at https://opentdb.com/api_category.php.

### Design

- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) from Google Fonts (open font licence).

### AI: Groq

- Models (to check which model names exist): https://console.groq.com/docs/models. The model name I first tried (`llama-3.1-8b-instant`) was refused for my account, so I asked the Groq models endpoint (`https://api.groq.com/openai/v1/models`) which models my key can use and chose `openai/gpt-oss-20b`.
- Request format (the OpenAI-compatible chat endpoint): https://console.groq.com/docs/api-reference
- Netlify Functions: https://docs.netlify.com/functions/overview/
- I did not read these pages in full myself. Before presenting, read the API reference and understand what each part of the request in `suggest.js` does.
