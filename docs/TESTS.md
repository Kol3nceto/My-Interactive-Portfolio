# Tests

> **Update 13.12.2026:** part G (AI goal suggestions) was added at the end of the checks. Checks T1–T41 were run on 10.12.2026 and were not repeated for this update.

The checks were run on 10.12.2026 with an automated script (Playwright + headless Chromium) against the site opened from the file system (`file://`). The “Actual result” column was recorded by the run itself, not assumed.

**Overall result: 41 of 41 checks passed.**

> The automated checks were run by the AI assistant, not by me. I also repeated them manually in my browser.

**Important for part E:** the AI's environment has no internet access, so the API checks use a mocked server. They show how the site reacts to every kind of reply and error, but they do not prove that the real opentdb.com server is working right now. The real request has to be checked manually.

## Summary

| # | Check | Part | Status |
|---|---|---|---|
| T1 | Initial state | A | ✅ passed |
| T2 | Empty input | A | ✅ passed |
| T3 | Only spaces | A | ✅ passed |
| T4 | Adding a valid goal | A | ✅ passed |
| T5 | Duplicates | A | ✅ passed |
| T6 | Completing and reactivating a goal | A | ✅ passed |
| T7 | Filtering | A | ✅ passed |
| T8 | Reload | A | ✅ passed |
| T9 | Deleting with confirmation | A | ✅ passed |
| T10 | No results for a filter | A | ✅ passed |
| T11 | Deleting all goals | A | ✅ passed |
| T12 | HTML in the input | A | ✅ passed |
| T13 | Length limit | A | ✅ passed |
| T14 | “Clear Completed” is hidden without completed goals | B | ✅ passed |
| T15 | “Clear Completed” appears when goals are completed | B | ✅ passed |
| T16 | The button is hidden with the “Active” filter | B | ✅ passed |
| T17 | Cancelling Clear Completed | B | ✅ passed |
| T18 | Deleting only the completed goals | B | ✅ passed |
| T19 | Deletion persists after reload | B | ✅ passed |
| T20 | Clear Completed with the “Finished” filter | B | ✅ passed |
| T21 | Menu on all three pages | C | ✅ passed |
| T22 | Theme shared between pages | C | ✅ passed |
| T23 | The menu does not move | C | ✅ passed |
| T24 | Phone layout (375 px) | C | ✅ passed |
| T25 | System dark theme | C | ✅ passed |
| T26 | Choosing a topic | D | ✅ passed |
| T27 | Quiz: all correct answers | D | ✅ passed |
| T28 | Quiz: all wrong answers | D | ✅ passed |
| T29 | Quiz: “Try again” and saved results | D | ✅ passed |
| T30 | API: successful load and play | E | ✅ passed |
| T31 | API: pause between requests | E | ✅ passed |
| T32 | API: HTTP 429 | E | ✅ passed |
| T33 | After an error: built-in topics work | E | ✅ passed |
| T34 | API: response_code 5 | E | ✅ passed |
| T35 | API: no internet | E | ✅ passed |
| T36 | API: server error (500) | E | ✅ passed |
| T37 | API: invalid JSON | E | ✅ passed |
| T38 | API: no questions | E | ✅ passed |
| T39 | API: unexpected format | E | ✅ passed |
| T40 | API: timeout | E | ✅ passed |
| T41 | Console errors | F | ✅ passed |
| N1 | AI function with a fake AI (parsing, validation, error codes, the key stays on the server) | G | ✅ passed |
| T42 | AI: suggestions are shown and can be added | G | ✅ passed |
| T43 | AI: HTML in a suggestion is shown as text | G | ✅ passed |
| T44 | AI: fallback when the function fails (500) | G | ✅ passed |
| T45 | AI: fallback when the AI answer is unusable | G | ✅ passed |
| T46 | AI: short topic and pause between requests | G | ✅ passed |
| T47 | AI: opened from the file system (no server function) | G | ✅ passed |
| M1 | The real AI on my computer with `netlify dev` | G | ✅ passed (manual) |

The checks required by the assignment are T2 and T3 (empty input), T5 (duplicates), T8 (reload), T7 (filtering) and T11 (deleting all goals). For the external API, T30–T40 cover loading, the pause between requests and the errors (no connection, rate limit, bad reply, timeout).

## Details

## A. Learning plan (`index.html`)

### T1 Initial state

- **Steps:** Opening the site for the first time
- **Expected result:** 3 default goals; total 3, completed 0, 0%
- **Actual result:** goals=['Learn JavaScript', 'Learn Git and GitHub', 'Learn adaptive design with CSS']; stats=('3', '0', '0%')
- **Status:** ✅ passed

### T2 Empty input

- **Steps:** Clicking “Add” with an empty field
- **Expected result:** A message is shown; the goal is not added (total stays 3)
- **Actual result:** message=«Please enter a valid goal – empty input or only spaces is not accepted.»; total=3
- **Status:** ✅ passed

### T3 Only spaces

- **Steps:** Typing 5 spaces and clicking “Add”
- **Expected result:** A message is shown; the goal is not added (total stays 3)
- **Actual result:** message=«Please enter a valid goal – empty input or only spaces is not accepted.»; total=3
- **Status:** ✅ passed

### T4 Adding a valid goal

- **Steps:** Typing “Learn HTML semantics” and clicking “Add”
- **Expected result:** The goal appears in the list; total 4, 0%; the field is cleared
- **Actual result:** goals=['Learn JavaScript', 'Learn Git and GitHub', 'Learn adaptive design with CSS', 'Learn HTML semantics']; stats=('4', '0', '0%'); field=«»
- **Status:** ✅ passed

### T5 Duplicates

- **Steps:** Typing “ learn javascript ” and “LEARN   JAVASCRIPT” (“Learn JavaScript” already exists)
- **Expected result:** Both attempts are rejected with a message; total stays 4
- **Actual result:** messages=«This goal already exists.» / «This goal already exists.»; total=4/4
- **Status:** ✅ passed

### T6 Completing and reactivating a goal

- **Steps:** Ticking the first goal, then unticking it
- **Expected result:** After ticking: 1 completed, 25%; after unticking: 0 completed, 0%
- **Actual result:** after ticking=('4', '1', '25%'); after unticking=('4', '0', '0%')
- **Status:** ✅ passed

### T7 Filtering

- **Steps:** 2 of 4 goals are completed; selecting Active, Finished, All
- **Expected result:** Active: 2 rows; Finished: 2 rows; All: 4 rows; the percentage is 50% with every filter
- **Actual result:** Active=(2, ('4', '2', '50%')); Finished=(2, ('4', '2', '50%')); All=(4, ('4', '2', '50%'))
- **Status:** ✅ passed

### T8 Reload

- **Steps:** Reloading the page (F5) with 4 goals, 2 completed
- **Expected result:** Same goals, same ticks, 50%
- **Actual result:** before=(['Learn JavaScript', 'Learn Git and GitHub', 'Learn adaptive design with CSS', 'Learn HTML semantics'], ('4', '2', '50%')); after=(['Learn JavaScript', 'Learn Git and GitHub', 'Learn adaptive design with CSS', 'Learn HTML semantics'], ('4', '2', '50%')); ticked=2
- **Status:** ✅ passed

### T9 Deleting with confirmation

- **Steps:** “Delete” → Cancel; then “Delete” → confirm
- **Expected result:** The dialog asks for confirmation; after Cancel 4 goals; after confirming 3
- **Actual result:** dialog=«Are you sure you want to delete goal „Learn JavaScript“?»; after cancel=4; after confirming=3
- **Status:** ✅ passed

### T10 No results for a filter

- **Steps:** No completed goals; selecting “Finished”
- **Expected result:** A message says there are no completed goals
- **Actual result:** visible message=«There are no completed goals yet.»
- **Status:** ✅ passed

### T11 Deleting all goals

- **Steps:** Deleting every goal, then reloading
- **Expected result:** Empty list with a message; 0 / 0 / 0%; after reload it stays empty (the default goals do not come back)
- **Actual result:** stats=('0', '0', '0%'); message=«You don't have any learning goals yet. Add your first goal above.»; after reload: stats=('0', '0', '0%'), goals=0
- **Status:** ✅ passed

### T12 HTML in the input

- **Steps:** Typing &lt;img src=x onerror="window.__xss=1"&gt;&lt;b&gt;bold&lt;/b&gt;
- **Expected result:** The text is shown literally; there are no &lt;img&gt;/&lt;b&gt; elements; the code is not executed
- **Actual result:** text shown=['&lt;img src=x onerror="window.__xss=1"&gt;&lt;b&gt;bold&lt;/b&gt;']; img=0; b=0; code executed=False; after reload=['&lt;img src=x onerror="window.__xss=1"&gt;&lt;b&gt;bold&lt;/b&gt;']
- **Status:** ✅ passed

### T13 Length limit

- **Steps:** Pasting 200 characters into the field
- **Expected result:** The field accepts at most 120 characters
- **Actual result:** characters accepted=120
- **Status:** ✅ passed

## B. “Clear Completed” button

### T14 “Clear Completed” is hidden without completed goals

- **Steps:** Opening the site (no completed goals)
- **Expected result:** The button is not visible
- **Actual result:** hidden=True
- **Status:** ✅ passed

### T15 “Clear Completed” appears when goals are completed

- **Steps:** Completing 2 of 3 goals
- **Expected result:** The button is visible
- **Actual result:** visible=True
- **Status:** ✅ passed

### T16 The button is hidden with the “Active” filter

- **Steps:** Selecting Active, then Finished
- **Expected result:** Hidden with Active, visible with Finished
- **Actual result:** with Active hidden=True; with Finished visible=True
- **Status:** ✅ passed

### T17 Cancelling Clear Completed

- **Steps:** “Clear Completed” → Cancel
- **Expected result:** The dialog says how many goals will be deleted; nothing is deleted
- **Actual result:** dialog=«Are you sure you want to delete 2 completed goals?»; goals=3; stats=('3', '2', '67%')
- **Status:** ✅ passed

### T18 Deleting only the completed goals

- **Steps:** “Clear Completed” → Delete
- **Expected result:** Only the unfinished goal remains; total 1, 0, 0%; the button hides
- **Actual result:** remaining=['Learn adaptive design with CSS']; stats=('1', '0', '0%'); button hidden=True
- **Status:** ✅ passed

### T19 Deletion persists after reload

- **Steps:** Reloading the page
- **Expected result:** 1 goal remains
- **Actual result:** goals=1; stats=('1', '0', '0%')
- **Status:** ✅ passed

### T20 Clear Completed with the “Finished” filter

- **Steps:** One goal, ticking it, “Finished” filter, “Clear Completed” → Delete
- **Expected result:** The list is empty with a message; 0, 0, 0%
- **Actual result:** message=«You don't have any learning goals yet. Add your first goal above.»; stats=('0', '0', '0%')
- **Status:** ✅ passed

## C. Pages, menu, theme and layout

### T21 Menu on all three pages

- **Steps:** Opening index.html, quiz.html and stats.html
- **Expected result:** Every page has the Plan/Quiz/Stats menu and the current page is marked
- **Actual result:** index.html: ['Plan', 'Quiz', 'Stats'], current=['Plan']; quiz.html: ['Plan', 'Quiz', 'Stats'], current=['Quiz']; stats.html: ['Plan', 'Quiz', 'Stats'], current=['Stats']
- **Status:** ✅ passed

### T22 Theme shared between pages

- **Steps:** Switching the theme on Plan, going to Quiz, switching it on Stats, reloading
- **Expected result:** The theme is kept between pages and after reload
- **Actual result:** Plan→dark; Quiz=dark; Stats after click=light; after reload=light
- **Status:** ✅ passed

### T23 The menu does not move

- **Steps:** Measuring the menu position on Plan, after switching the theme, and on Quiz
- **Expected result:** The same horizontal position (note: a scrollbar cannot be shown in a headless browser)
- **Actual result:** 265px / 265px / 265px
- **Status:** ✅ passed

### T24 Phone layout (375 px)

- **Steps:** Opening at 375 px width and adding a very long goal; the menu is on its own row
- **Expected result:** No horizontal scrolling; the menu is below the title
- **Actual result:** scrollWidth/clientWidth=375/375; menu top=-1389 &gt; title top=-1442
- **Status:** ✅ passed

### T25 System dark theme

- **Steps:** Opening with no saved theme while the system uses dark mode
- **Expected result:** The background is dark (rgb(16, 19, 27))
- **Actual result:** background=rgb(16, 19, 27)
- **Status:** ✅ passed

## D. Quiz with built-in questions

### T26 Choosing a topic

- **Steps:** Opening quiz.html
- **Expected result:** Four buttons: JavaScript, Git, CSS and Computers (online)
- **Actual result:** ['JavaScript', 'Git', 'CSS', 'Computers (online)']
- **Status:** ✅ passed

### T27 Quiz: all correct answers

- **Steps:** Topic JavaScript, 5 correct answers
- **Expected result:** After answering: the buttons lock, feedback and Next appear; result 5 out of 5, no review of mistakes
- **Actual result:** result=«You scored 5 out of 5 in JavaScript.»; locked=True; review visible=False
- **Status:** ✅ passed

### T28 Quiz: all wrong answers

- **Steps:** Topic Git, 5 wrong answers
- **Expected result:** Result 0 out of 5; the review lists 5 questions
- **Actual result:** result=«You scored 0 out of 5 in Git.»; questions in the review=5
- **Status:** ✅ passed

### T29 Quiz: “Try again” and saved results

- **Steps:** “Try again”, then reload
- **Expected result:** A new round starts at question 1; both results are saved and the best ones are shown
- **Actual result:** new round=True; Best scores: JavaScript 5/5 · Git 0/5; saved=2
- **Status:** ✅ passed

## E. Quiz with the external API (mocked server)

### T30 API: successful load and play

- **Steps:** Clicking “Computers (online)” (mocked server) and answering all 5 questions
- **Expected result:** A request to opentdb.com with category=18; text decoded correctly; result 5 out of 5; the result appears in the best scores
- **Actual result:** request=https://opentdb.com/api.php?amount=5&amp;category=18&amp;type=multiple&amp;encode=url3986; example=«What does "Q0" mean &amp; more?»; You scored 5 out of 5 in Computers (online).; Best scores: Computers (online) 5/5
- **Status:** ✅ passed

### T31 API: pause between requests

- **Steps:** A second click right after the first request
- **Expected result:** A message to wait (limit: 1 request per 5 seconds); no new request
- **Actual result:** «Please wait 5 seconds before loading again. You can still play the built-in topics.»; requests to the server=1
- **Status:** ✅ passed

### T32 API: HTTP 429

- **Steps:** The server replies with status 429
- **Expected result:** A message containing “Too many requests”; the topic screen stays; the buttons work
- **Actual result:** «Too many requests. Wait a few seconds and try again. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T33 After an error: built-in topics work

- **Steps:** After the error: a second click, then topic Git
- **Expected result:** A message to wait; the Git topic starts normally
- **Actual result:** «Please wait 5 seconds before loading again. You can still play the built-in topics.»; question visible=True
- **Status:** ✅ passed

### T34 API: response_code 5

- **Steps:** HTTP 200 with response_code 5
- **Expected result:** A message containing “Too many requests”; the topic screen stays; the buttons work
- **Actual result:** «Too many requests. Wait a few seconds and try again. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T35 API: no internet

- **Steps:** The request is aborted (as with no connection)
- **Expected result:** A message containing “Could not reach”; the topic screen stays; the buttons work
- **Actual result:** «Could not reach the server. Check your internet connection. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T36 API: server error (500)

- **Steps:** The server replies with status 500
- **Expected result:** A message containing “(500)”; the topic screen stays; the buttons work
- **Actual result:** «The server returned an error (500). You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T37 API: invalid JSON

- **Steps:** The reply is not JSON
- **Expected result:** A message containing “could not be read”; the topic screen stays; the buttons work
- **Actual result:** «The server sent an answer that could not be read. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T38 API: no questions

- **Steps:** response_code 1 and an empty list
- **Expected result:** A message containing “No questions”; the topic screen stays; the buttons work
- **Actual result:** «No questions were available. Try again later. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T39 API: unexpected format

- **Steps:** A question without answers
- **Expected result:** A message containing “unexpected format”; the topic screen stays; the buttons work
- **Actual result:** «The questions had an unexpected format. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

### T40 API: timeout

- **Steps:** The server never answers (the timeout is reduced to 0.3 s for the test)
- **Expected result:** A message containing “too long”; the topic screen stays; the buttons work
- **Actual result:** «The server took too long to answer. You can still play the built-in topics.»; buttons enabled=True
- **Status:** ✅ passed

## F. Overall

### T41 Console errors

- **Steps:** Watching the console and uncaught errors during all checks
- **Expected result:** No JavaScript errors
- **Actual result:** errors=[]
- **Status:** ✅ passed


## G. AI goal suggestions (checked on 13.12.2026)

The checks T42–T47 were run by the AI assistant with `python3 tests/ai_browser_checks.py` on a local server. The AI function is replaced by a mocked answer, so they test how the page reacts, not the real AI. N1 runs with `node tests/suggest.test.js`.

### N1 AI function with a fake AI

- **Steps:** The function is called with a fake `fetch` instead of Groq: a valid answer, an answer wrapped in text, a broken answer, invalid items, more than 4 items, a GET request, a missing key, a broken body, an empty topic, a 500-character topic, an AI error, an unusable answer and a network error.
- **Expected result:** Status 200 only for a usable answer (at most 4 suggestions); 405, 500, 400 and 502 for the other cases; the topic is cut to 80 characters; the key is sent only in the `Authorization` header to the AI and never appears in the answer; the 11th request in a minute from one visitor gets 429 while another visitor is still served; a body over 5000 characters gets 413.
- **Actual result:** suggest function: all checks passed
- **Status:** ✅ passed

### T42 AI: suggestions are shown and can be added

- **Steps:** Type a topic, click Suggest goals (function mocked), click Add on the first suggestion
- **Expected result:** 2 suggestions labelled as AI; the goal appears in the plan; the button says Added
- **Actual result:** status='Suggestions generated by AI. Review them before adding.'; goals=['Learn JavaScript', 'Learn Git and GitHub', 'Learn adaptive design with CSS', 'Master Flexbox']
- **Status:** ✅ passed

### T43 AI: HTML in a suggestion is shown as text

- **Steps:** The mocked AI returns a goal '<b>Bold goal</b>'
- **Expected result:** No <b> element in the list
- **Actual result:** literal text shown
- **Status:** ✅ passed

### T44 AI: fallback when the function fails (500)

- **Steps:** The mocked function answers 500
- **Expected result:** Message says built-in suggestions (not AI); 3 suggestions are still shown
- **Actual result:** 'The AI service is not available right now. Showing built-in suggestions instead (not AI).'; items=2
- **Status:** ✅ passed

### T45 AI: fallback when the AI answer is unusable

- **Steps:** The mocked function answers 200 with an empty list
- **Expected result:** Built-in suggestions are shown with the (not AI) label
- **Actual result:** The AI answer could not be used. Showing built-in suggestions instead (not AI).
- **Status:** ✅ passed

### T46 AI: short topic and pause between requests

- **Steps:** Submit 'a'; then submit a real topic twice quickly
- **Expected result:** A message for the short topic with no request; the second quick submit says 'Please wait'
- **Actual result:** 'Please type a topic you want to learn.'; 'Please wait 3 seconds.'; requests=1
- **Status:** ✅ passed

### T47 AI: opened from the file system (no server function)

- **Steps:** Open index.html with file:// and ask for suggestions
- **Expected result:** Friendly message and built-in suggestions; no JS error
- **Actual result:** The AI service could not be reached. Showing built-in suggestions instead (not AI).
- **Status:** ✅ passed

### M1 The real AI on my computer

- **Steps:** Started the site with `netlify dev` with a real Groq key in `.env`, typed a topic, clicked “Suggest goals” and added a suggestion to the plan.
- **Expected result:** The suggestions are shown with the message “Suggestions generated by AI”; the added goal appears in the plan.
- **Actual result:** It worked. The first try failed with `model_not_found` (the model name was refused); after changing the model to `openai/gpt-oss-20b` the suggestions appeared. *(Reported by me after trying it; it was not recorded by a script.)*
- **Status:** ✅ passed (manual)

**Design check (13.12.2026):** after the visual redesign (side rail, phone tab bar, new quiz markup) the three pages were opened in a headless browser at desktop and phone width in light and dark theme and looked correct; the 6 checks T42–T47 were repeated and passed. The web fonts could not be loaded there (no internet), so the typography, the design in Firefox and Safari and the quiz flow with the new progress bar were checked only by looking at screenshots, not by automated checks.

**Still to check by hand:** the deployed site on Netlify with the key set in the Netlify settings, and the page with the key removed (the built-in suggestions must appear).

## Notes on how the testing went

- On the first run of the learning-plan checks, the script stopped at the step that removes ticks. The cause was the test tool: the list is re-rendered after every change, and Playwright's `uncheck()` loses the element. I checked separately that the site works correctly (clicking a tick by hand returns the goal to active) and replaced `check()`/`uncheck()` with a plain click. Nothing in the site's code was changed.
- The content shifting to the left on the long page comes from the scrollbar, which the short pages do not have. A headless browser uses hidden scrollbars, so this cannot be reproduced automatically. The fix (`scrollbar-gutter: stable`) was checked by hand in a normal browser. Check T23 only shows that the menu does not move when the theme or the page changes.
