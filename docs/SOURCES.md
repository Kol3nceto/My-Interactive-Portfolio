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

**What I can explain in my own words:** I have a general understanding of all of the code for the browser at this point in time. 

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
