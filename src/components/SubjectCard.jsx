
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faCheckCircle,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

function SubjectCard({ subject, tasks = [], onClick }) {
  const subjectTasks = tasks.filter(
    (task) => task.subjectId === subject.id
  );

  const completedTasks = subjectTasks.filter(
    (task) => task.done
  ).length;

  const progress =
    subjectTasks.length > 0
      ? Math.round((completedTasks / subjectTasks.length) * 100)
      : 0;

  return (
    <button
      onClick={onClick}
      className="group w-full rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{
            backgroundColor: `${subject.color}18`,
            color: subject.color,
          }}
        >
          <FontAwesomeIcon icon={faBookOpen} size="lg" />
        </div>

        <FontAwesomeIcon
          icon={faArrowRight}
          className="text-[#A59A88] transition group-hover:translate-x-1 group-hover:text-[#245B45]"
        />
      </div>

      <h3 className="mt-5 font-bold text-[#493D2D]">
        {subject.name}
      </h3>

      <div className="mt-2 flex items-center justify-between text-xs text-[#8B806E]">
        <span>{subjectTasks.length} study tasks</span>
        <span>{progress}% complete</span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EDE6D9]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
            backgroundColor: subject.color,
          }}
        />
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-[#547D61]">
        <FontAwesomeIcon icon={faCheckCircle} />
        {completedTasks} completed
      </div>
    </button>
  );
}

export default SubjectCard;
