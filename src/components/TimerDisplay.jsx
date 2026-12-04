
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faStop,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

function TimerDisplay() {
  const { state, dispatch } = useContext(AppContext);

  const [now, setNow] = useState(Date.now());
  const [selectedSubject, setSelectedSubject] = useState(
    state.subjects[0]?.id || ""
  );

  const timer = state.timer;

  useEffect(() => {
    if (!timer.running) return;

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [timer.running]);

  const elapsedSeconds = timer.running
    ? Math.floor((now - timer.startedAt) / 1000)
    : 0;

  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;

  const formatTime = (value) => String(value).padStart(2, "0");

  const handleStart = () => {
    if (!selectedSubject) return;

    dispatch({
      type: "START_TIMER",
      subjectId: selectedSubject,
    });

    setNow(Date.now());
  };

  const handleStop = () => {
    if (!timer.running) return;

    const stoppedAt = Date.now();

    const session = {
      id: crypto.randomUUID(),
      subjectId: timer.subjectId,
      startedAt: timer.startedAt,
      stoppedAt,
      duration: Math.max(
        0,
        Math.floor((stoppedAt - timer.startedAt) / 1000)
      ),
    };

    dispatch({
      type: "STOP_TIMER",
      session,
    });
  };

  const activeSubject = state.subjects.find(
    (subject) => subject.id === timer.subjectId
  );

  return (
    <section className="rounded-2xl bg-[#173F32] p-6 text-white shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#D5E3D4]">
            Pomodoro Study Timer
          </p>
          <h2 className="mt-1 text-xl font-bold">
            Focus on your goals
          </h2>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
          <FontAwesomeIcon icon={faClock} size="lg" />
        </div>
      </div>

      <div className="my-8 text-center">
        <p className="font-mono text-5xl font-bold tracking-wider sm:text-6xl">
          {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
        </p>

        <p className="mt-3 text-sm text-[#D5E3D4]">
          {timer.running
            ? `Studying ${activeSubject?.name || "your subject"}`
            : "Ready for your next study session?"}
        </p>
      </div>

      {!timer.running && (
        <div className="mx-auto mb-5 max-w-sm">
          <label className="mb-2 block text-sm text-[#D5E3D4]">
            Choose a subject
          </label>

          <select
            value={selectedSubject}
            onChange={(event) => setSelectedSubject(event.target.value)}
            className="w-full rounded-xl border border-white/20 bg-[#245B45] px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#A5B99A]"
          >
            {state.subjects.map((subject) => (
              <option
                key={subject.id}
                value={subject.id}
                className="bg-[#173F32]"
              >
                {subject.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex justify-center">
        {timer.running ? (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 rounded-xl bg-[#E8C9A8] px-7 py-3 font-semibold text-[#493D2D] transition hover:bg-[#F3DCC2]"
          >
            <FontAwesomeIcon icon={faStop} />
            Stop Session
          </button>
        ) : (
          <button
            onClick={handleStart}
            disabled={!state.subjects.length}
            className="flex items-center gap-2 rounded-xl bg-[#A5B99A] px-7 py-3 font-semibold text-[#173F32] transition hover:bg-[#BBD0AF] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faPlay} />
            Start Studying
          </button>
        )}
      </div>
    </section>
  );
}

export default TimerDisplay;
