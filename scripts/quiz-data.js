// Quiz questions. To add one, copy a block and change it:
// `answer` is the position (starting at 0) of the correct option.
const QUIZ_TOPICS = {
  JavaScript: [
    {
      question: "Which keyword declares a variable that cannot be reassigned?",
      options: ["var", "let", "const", "static"],
      answer: 2,
    },
    {
      question: "What does === do?",
      options: [
        "Compares value and type, without converting",
        "Assigns a value to a variable",
        "Compares values after converting their types",
        "Checks that a variable exists",
      ],
      answer: 0,
    },
    {
      question: "Which array method adds an item to the end?",
      options: ["pop()", "push()", "shift()", "unshift()"],
      answer: 1,
    },
    {
      question: 'What does document.getElementById("a") return?',
      options: [
        "The element with that id (or null)",
        "An array of all elements",
        "Only the text of the element",
        "Always true",
      ],
      answer: 0,
    },
    {
      question: "What does typeof [] return?",
      options: ['"array"', '"object"', '"list"', '"undefined"'],
      answer: 1,
    },
  ],

  Git: [
    {
      question: "Which command uploads your commits to GitHub?",
      options: ["git pull", "git push", "git clone", "git add"],
      answer: 1,
    },
    {
      question: "What does git add do?",
      options: [
        "Saves a commit",
        "Stages changes for the next commit",
        "Downloads a repository",
        "Deletes a file",
      ],
      answer: 1,
    },
    {
      question: "Which command shows which files are changed or staged?",
      options: ["git log", "git status", "git init", "git remote"],
      answer: 1,
    },
    {
      question: "What does git clone do?",
      options: [
        "Copies a remote repository to your computer",
        "Creates a new branch",
        "Undoes the last commit",
        "Merges two branches",
      ],
      answer: 0,
    },
    {
      question: 'What does git commit -m "message" do?',
      options: [
        "Uploads changes to GitHub",
        "Saves the staged changes as a snapshot with a message",
        "Downloads the latest changes",
        "Shows the commit history",
      ],
      answer: 1,
    },
  ],

  CSS: [
    {
      question: "Which property changes the text color?",
      options: ["font-color", "text-style", "color", "foreground"],
      answer: 2,
    },
    {
      question: "Which declaration makes an element a flex container?",
      options: ["display: flex;", "flex: container;", "position: flex;", "layout: flex;"],
      answer: 0,
    },
    {
      question: "Which unit is relative to the width of the viewport?",
      options: ["px", "em", "pt", "vw"],
      answer: 3,
    },
    {
      question: "What does a media query do?",
      options: [
        "Loads images faster",
        "Applies styles only when a condition, like screen width, matches",
        "Plays audio and video",
        "Imports another stylesheet",
      ],
      answer: 1,
    },
    {
      question: 'Which selector selects the element with id="menu"?',
      options: [".menu", "menu", "*menu", "#menu"],
      answer: 3,
    },
  ],
};
