
import { createSlice } from "@reduxjs/toolkit";
import { isOverdue } from "../../utils/dateHelpers";

const initialState = [];

const tasksSlice = createSlice({
  name: "tasks",
  initialState,

  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.push(action.payload);
      },

      prepare(task) {
        return {
          payload: {
            ...task,
            id: crypto.randomUUID(),
            createdAt: Date.now(),
            completed: false,
          },
        };
      },
    },

    toggleTask: (state, action) => {
      const task = state.find(
        (item) => item.id === action.payload
      );

      if (task) {
        task.completed = !task.completed;
      }
    },

    deleteTask: (state, action) => {
      return state.filter(
        (task) => task.id !== action.payload
      );
    },

    updateTask: (state, action) => {
      const task = state.find(
        (item) => item.id === action.payload.id
      );

      if (task) {
        Object.assign(task, action.payload.changes);
      }
    },
  },
});

export const {
  addTask,
  toggleTask,
  deleteTask,
  updateTask,
} = tasksSlice.actions;

// Select all tasks
export const selectAllTasks = (state) => state.tasks;

// Select a single task
export const selectTaskById = (state, taskId) =>
  state.tasks.find((task) => task.id === taskId);

// Selector factory: select tasks belonging to a subject
export const selectTasksBySubject = (subjectId) => (state) =>
  state.tasks.filter((task) => task.subjectId === subjectId);

// Count completed tasks
export const selectCompletedCount = (state) =>
  state.tasks.filter((task) => task.completed).length;

// Select overdue tasks
export const selectOverdueTasks = (state) =>
  state.tasks.filter((task) =>
    isOverdue(task.dueDate, task.completed)
  );

export default tasksSlice.reducer;
