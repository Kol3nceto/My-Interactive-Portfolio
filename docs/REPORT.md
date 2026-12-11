# Short report

## What was difficult

Technical points while building the site:

1. **Identical goals written differently.** “Learn JavaScript” and “ learn javascript ” must be recognised as the same goal.
2. **Default goals and deleting everything.** If the default goals were added every time the list is empty, deleting all goals would bring them back after a reload.
3. **A percentage that ignores the filter.** The counters must not change when the filter changes.
4. **Showing typed text safely.** A user can type HTML, which must not be executed.
5. **Testing.** I had to check many different situations (empty input, duplicates, reload, deleting everything), not just make sure it “seems to work”.
6. **Deleting several goals at once (“Clear Completed”).** I changed the deleting code to work with a list of goals instead of one. My first attempt had mistakes: a variable with the wrong name, passing a single goal instead of a list, and checking `goal.completed` instead of `goal.done`. They were found when the code was reviewed and fixed.
7. **Several pages with a shared menu.** I did not want to copy the title and menu into every HTML file, so I moved them into `scripts/layout.js`. The theme and the work with `localStorage` became shared too (`theme.js`, `storage.js`).
8. **The menu and content shifting.** On the long page a scrollbar appeared and the content moved to the left, and the menu moved when the theme was changed.
9. **The external API.** Open Trivia DB allows only one request every 5 seconds, it may not answer, may return an error or an unexpected format, and the text comes encoded.
10. **Git and GitHub.** At first `git` was not recognised in the terminal. The first time I cloned the repository inside the project folder, which created a nested folder, so I learned to work only in the cloned folder.

> I also found it hard to get used to the different structure and syntax of JavaScript. The newest and most unfamiliar thing for me was working with the DOM after C#.

## How I solved it

1. **Identical goals:** the text is normalised (`trim`, collapsing spaces) and compared with `toLocaleLowerCase("en")`. The functions are `normalize()` and `toKey()` in `scripts/app.js`.
2. **Default goals:** they are loaded only when there is no record in `localStorage` yet. An empty list that was already saved stays empty (check T11).
3. **Percentage:** it is calculated from the whole `goals` array, not from the elements on screen (check T7).
4. **Safe text:** elements are created with `createElement` and the text is set with `textContent`, not `innerHTML`. The same applies to the questions from the API (checks T12 and T30).
5. **Testing:** I checked that the site works correctly. The automated checks (41, all passed) are described in `docs/TESTS.md`.
6. **Deleting several goals:** I keep a `goalsToDelete` list and, on confirmation, remove all those goals with one filter, one save and one re-render (checks T14–T20).
7. **Shared menu:** `layout.js` builds the title and the menu on every page and marks the current one with `aria-current` (checks T21–T22).
8. **The shifting:** I added `scrollbar-gutter: stable` to `html` and pushed the theme button to the right with `margin-left: auto`, so the menu position no longer depends on its width (check T23).
9. **The API:** all the request code is in `scripts/trivia-api.js`. It returns questions in the same format as the built-in ones, or throws an error with a message that is safe to show. It has an 8-second timeout, a pause between requests, a check of the reply, and decoding with `decodeURIComponent`. The built-in topics stay available after every error (checks T30–T40).
10. **Git:** I work only in the cloned folder and follow the order `git status`, `git add`, `git commit`, `git push`.

## What I still do not understand

> I'm still not fully used to working with JavaScript and I don't know some of the built-in functions.

## What is unfinished

- **The Stats page:** for now it is only a placeholder with a title and the menu.
- **The AI feature:** not built yet (for example, suggestions for learning goals).
- **The real API:** the API checks use a mocked server because the testing environment has no internet. They need to be checked by hand with a real connection and with the internet turned off.
- **Browsers:** the automated checks run only in Chromium. I checked by hand in Chrome and on my phone. It has not been tested in Firefox and Safari.
- **Accessibility:** there are semantic elements, `aria` attributes and a visible focus, but the site has not been checked with a screen reader.
- **Editing goals:** goals can be added and deleted, but the text of an existing goal cannot be changed.
- **Menu on phones:** the menu moves to its own row, but there is no collapsible “hamburger” menu.
