
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  running: false,
  startedAt: null,
  subjectId: null,
};

const timerSlice = createSlice({
  name: "timer",
  initialState,

  reducers: {
    timerStarted: {
      reducer: (state, action) => {
        state.running = true;
        state.startedAt = action.payload.startedAt;
        state.subjectId = action.payload.subjectId;
      },

      prepare(subjectId) {
        return {
          payload: {
            subjectId,
            startedAt: Date.now(),
          },
        };
      },
    },

    timerStopped: {
      reducer: (state) => {
        state.running = false;
        state.startedAt = null;
        state.subjectId = null;
      },

      prepare({ startedAt, subjectId }) {
        const stoppedAt = Date.now();

        return {
          payload: {
            startedAt,
            subjectId,
            stoppedAt,
            duration: Math.max(
              0,
              Math.floor((stoppedAt - startedAt) / 1000)
            ),
          },
        };
      },
    },
  },
});

export const { timerStarted, timerStopped } = timerSlice.actions;

export const selectTimer = (state) => state.timer;

export default timerSlice.reducer;
