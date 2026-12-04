
import { createContext, useEffect, useReducer } from "react";

export const AppContext = createContext();

export const initialState = {
  user: null,
  theme: "light",

  subjects: [
    { id: "1", name: "Mathematics", color: "#6366F1" },
    { id: "2", name: "Biology", color: "#16A34A" },
    { id: "3", name: "Physics", color: "#F59E0B" },
    { id: "4", name: "Chemistry", color: "#EC4899" },
  ],

  tasks: [],
  filter: "all",
  search: "",

  timer: {
    running: false,
    startedAt: null,
    subjectId: null,
  },

  sessions: [],
};

export function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.task],
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id
            ? { ...task, completed: !task.completed }
            : task
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.id !== action.id
        ),
      };

    case "ADD_SUBJECT":
      return {
        ...state,
        subjects: [...state.subjects, action.subject],
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.filter,
      };

    case "SET_SEARCH":
      return {
        ...state,
        search: action.search,
      };

    case "START_TIMER":
      return {
        ...state,
        timer: {
          running: true,
          startedAt: Date.now(),
          subjectId: action.subjectId,
        },
      };

    case "STOP_TIMER":
      return {
        ...state,
        timer: {
          running: false,
          startedAt: null,
          subjectId: null,
        },
        sessions: action.session
          ? [...state.sessions, action.session]
          : state.sessions,
      };

    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };

    case "LOGIN":
      return {
        ...state,
        user: action.user,
      };

    case "LOGOUT":
      return {
        ...state,
        user: null,
      };

    default:
      return state;
  }
}

function loadFromStorage() {
  try {
    const savedState = localStorage.getItem("twiga-state");

    return savedState
      ? { ...initialState, ...JSON.parse(savedState) }
      : initialState;
  } catch {
    return initialState;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    appReducer,
    undefined,
    loadFromStorage
  );

  useEffect(() => {
    localStorage.setItem("twiga-state", JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
