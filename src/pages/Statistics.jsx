
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faCheckCircle,
  faClock,
  faBookOpen,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

function Statistics() {
  const { state } = useContext(AppContext);

  const totalTasks = state.tasks.length;

  const completedTasks = state.tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const totalStudySeconds = state.sessions.reduce(
    (total, session) => total + (session.duration || 0),
    0
  );

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return `${hours}h ${minutes}m`;
  };

  const subjectStudyTime = state.subjects.map((subject) => {
    const seconds = state.sessions
      .filter((session) => session.subjectId === subject.id)
      .reduce(
        (total, session) => total + (session.duration || 0),
        0
      );

    return { ...subject, seconds };
  });

  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEDC] text-[#245B45]">
            <FontAwesomeIcon icon={faChartLine} size="lg" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#173F32] sm:text-3xl">
              Study Statistics
            </h1>

            <p className="mt-1 text-sm text-[#81796B]">
              Understand your progress and celebrate your achievements.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <FontAwesomeIcon icon={faBookOpen} className="text-[#66816B]" />
          <p className="mt-3 text-sm text-[#81796B]">Total Tasks</p>
          <p className="mt-1 text-3xl font-bold text-[#173F32]">
            {totalTasks}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <FontAwesomeIcon icon={faCheckCircle} className="text-[#66816B]" />
          <p className="mt-3 text-sm text-[#81796B]">Completed Tasks</p>
          <p className="mt-1 text-3xl font-bold text-[#173F32]">
            {completedTasks}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <FontAwesomeIcon icon={faCalendarCheck} className="text-[#66816B]" />
          <p className="mt-3 text-sm text-[#81796B]">Pending Tasks</p>
          <p className="mt-1 text-3xl font-bold text-[#173F32]">
            {pendingTasks}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <FontAwesomeIcon icon={faClock} className="text-[#66816B]" />
          <p className="mt-3 text-sm text-[#81796B]">Total Study Time</p>
          <p className="mt-1 text-3xl font-bold text-[#173F32]">
            {formatDuration(totalStudySeconds)}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#173F32]">
              Task Completion
            </h2>

            <p className="mt-1 text-sm text-[#81796B]">
              Your overall task completion rate.
            </p>
          </div>

          <span className="text-2xl font-bold text-[#245B45]">
            {completionRate}%
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#E5DCCB]">
          <div
            className="h-full rounded-full bg-[#245B45] transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-[#81796B]">
          <span>{completedTasks} completed</span>
          <span>{pendingTasks} remaining</span>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#173F32]">
          Study Time by Subject
        </h2>

        <p className="mt-1 text-sm text-[#81796B]">
          See how much time you have spent on each subject.
        </p>

        <div className="mt-5 space-y-5">
          {subjectStudyTime.map((subject) => {
            const percentage =
              totalStudySeconds === 0
                ? 0
                : Math.round(
                    (subject.seconds / totalStudySeconds) * 100
                  );

            return (
              <div key={subject.id}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-medium text-[#493D2D]">
                    {subject.name}
                  </span>

                  <span className="text-[#81796B]">
                    {formatDuration(subject.seconds)}
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-[#E5DCCB]">
                  <div
                    className="h-full rounded-full bg-[#66816B]"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}

          {state.subjects.length === 0 && (
            <p className="text-sm text-[#81796B]">
              Add subjects to see your study statistics.
            </p>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#173F32]">
          Recent Study Sessions
        </h2>

        <div className="mt-4 space-y-3">
          {state.sessions.length === 0 ? (
            <p className="text-sm text-[#81796B]">
              No study sessions recorded yet. Start your timer to begin!
            </p>
          ) : (
            [...state.sessions]
              .reverse()
              .slice(0, 5)
              .map((session) => {
                const subject = state.subjects.find(
                  (item) => item.id === session.subjectId
                );

                return (
                  <div
                    key={session.id}
                    className="flex flex-col justify-between gap-2 rounded-xl bg-[#F3EBDD] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-[#173F32]">
                        {subject?.name || "Unknown subject"}
                      </p>

                      <p className="mt-1 text-xs text-[#81796B]">
                        {new Date(session.startedAt).toLocaleString()}
                      </p>
                    </div>

                    <span className="text-sm font-semibold text-[#245B45]">
                      {formatDuration(session.duration || 0)}
                    </span>
                  </div>
                );
              })
          )}
        </div>
      </section>
    </div>
  );
}

export default Statistics;
