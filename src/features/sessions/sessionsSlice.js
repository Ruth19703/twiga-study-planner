
import { createSlice } from "@reduxjs/toolkit";
import { timerStopped } from "../timer/timerSlice";

const initialState = [];

const sessionsSlice = createSlice({
  name: "sessions",
  initialState,

  reducers: {
    clearSessions: () => [],
  },

  extraReducers: (builder) => {
    builder.addCase(timerStopped, (state, action) => {
      const { startedAt, stoppedAt, subjectId, duration } =
        action.payload;

      state.push({
        id: crypto.randomUUID(),
        subjectId,
        startedAt,
        stoppedAt,
        duration,
      });
    });
  },
});

export const { clearSessions } = sessionsSlice.actions;

// Select all study sessions
export const selectAllSessions = (state) => state.sessions;

// Calculate study minutes per subject this week
export const selectMinutesPerSubjectThisWeek = (state) => {
  const now = new Date();

  const startOfWeek = new Date(now);
  const day = startOfWeek.getDay();

  startOfWeek.setDate(
    startOfWeek.getDate() - (day === 0 ? 6 : day - 1)
  );

  startOfWeek.setHours(0, 0, 0, 0);

  const minutesBySubject = {};

  state.sessions.forEach((session) => {
    if (new Date(session.startedAt) >= startOfWeek) {
      minutesBySubject[session.subjectId] =
        (minutesBySubject[session.subjectId] || 0) +
        Math.floor(session.duration / 60);
    }
  });

  return minutesBySubject;
};

export default sessionsSlice.reducer;
