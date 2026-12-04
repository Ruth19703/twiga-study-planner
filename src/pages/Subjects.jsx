
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SubjectList from "../components/SubjectList";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";

function Subjects() {
  const { state } = useContext(AppContext);

  const totalTasks = state.tasks.length;
  const completedTasks = state.tasks.filter(
    (task) => task.completed
  ).length;

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEDC] text-[#245B45]">
            <FontAwesomeIcon icon={faBookOpen} size="lg" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#173F32] sm:text-3xl">
              My Subjects
            </h1>

            <p className="mt-1 text-sm text-[#81796B]">
              Organize your courses and follow your progress.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <p className="text-sm text-[#81796B]">Total Subjects</p>
          <p className="mt-2 text-3xl font-bold text-[#173F32]">
            {state.subjects.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <p className="text-sm text-[#81796B]">Total Tasks</p>
          <p className="mt-2 text-3xl font-bold text-[#173F32]">
            {totalTasks}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5">
          <p className="text-sm text-[#81796B]">Overall Completion</p>
          <p className="mt-2 text-3xl font-bold text-[#173F32]">
            {completionRate}%
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <FontAwesomeIcon
            icon={faGraduationCap}
            className="text-[#66816B]"
            size="lg"
          />

          <div>
            <h2 className="text-lg font-bold text-[#173F32]">
              Subject Management
            </h2>

            <p className="mt-1 text-sm text-[#81796B]">
              Add subjects and monitor their task progress.
            </p>
          </div>
        </div>

        <SubjectList />
      </section>
    </div>
  );
}

export default Subjects;
