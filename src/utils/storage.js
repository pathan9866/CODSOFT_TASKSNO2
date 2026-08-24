const USERS_KEY = "quiz_maker_users";
const QUIZZES_KEY = "quiz_maker_quizzes";
const CURRENT_USER_KEY = "quiz_maker_current_user";

// Demo quizzes
const defaultQuizzes = [
  {
    id: "quiz1",
    title: "JavaScript Basics",
    description: "Test your knowledge of JavaScript fundamentals.",
    creator: "Admin",
    creatorId: "admin",
    questions: [
      {
        id: "q1",
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        correctAnswer: 0
      },
      {
        id: "q2",
        question: "Which method converts JSON into a JavaScript object?",
        options: [
          "JSON.parse()",
          "JSON.stringify()",
          "JSON.convert()",
          "JSON.object()"
        ],
        correctAnswer: 0
      },
      {
        id: "q3",
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        correctAnswer: 2
      }
    ],
    createdAt: new Date().toISOString()
  },

  {
    id: "quiz2",
    title: "Computer Science Fundamentals",
    description: "A quick quiz covering basic computer science concepts.",
    creator: "Admin",
    creatorId: "admin",
    questions: [
      {
        id: "q1",
        question: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Program Utility",
          "Control Processing User"
        ],
        correctAnswer: 0
      },
      {
        id: "q2",
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        correctAnswer: 1
      },
      {
        id: "q3",
        question: "Which language is primarily used for web page structure?",
        options: ["Python", "Java", "HTML", "C++"],
        correctAnswer: 2
      }
    ],
    createdAt: new Date().toISOString()
  }
];

export const initializeStorage = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([]));
  }

  if (!localStorage.getItem(QUIZZES_KEY)) {
    localStorage.setItem(
      QUIZZES_KEY,
      JSON.stringify(defaultQuizzes)
    );
  }
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );
};

export const getQuizzes = () => {
  return JSON.parse(localStorage.getItem(QUIZZES_KEY)) || [];
};

export const saveQuizzes = (quizzes) => {
  localStorage.setItem(
    QUIZZES_KEY,
    JSON.stringify(quizzes)
  );
};

export const getCurrentUser = () => {
  return JSON.parse(
    localStorage.getItem(CURRENT_USER_KEY)
  );
};

export const setCurrentUser = (user) => {
  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};