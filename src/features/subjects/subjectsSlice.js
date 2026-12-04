
import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: "1", name: "Mathematics", color: "#6366F1" },
  { id: "2", name: "Biology", color: "#16A34A" },
  { id: "3", name: "Physics", color: "#F59E0B" },
  { id: "4", name: "Chemistry", color: "#EC4899" },
];

const subjectsSlice = createSlice({
  name: "subjects",
  initialState,

  reducers: {
    addSubject: {
      reducer: (state, action) => {
        state.push(action.payload);
      },

      prepare(subject) {
        return {
          payload: {
            ...subject,
            id: crypto.randomUUID(),
          },
        };
      },
    },

    updateSubject: (state, action) => {
      const subject = state.find(
        (item) => item.id === action.payload.id
      );

      if (subject) {
        Object.assign(subject, action.payload.changes);
      }
    },

    deleteSubject: (state, action) => {
      return state.filter(
        (subject) => subject.id !== action.payload
      );
    },
  },
});

export const {
  addSubject,
  updateSubject,
  deleteSubject,
} = subjectsSlice.actions;

export const selectAllSubjects = (state) => state.subjects;

export const selectSubjectById = (state, subjectId) =>
  state.subjects.find((subject) => subject.id === subjectId);

export default subjectsSlice.reducer;
