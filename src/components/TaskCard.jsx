
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faTrash,
  faCalendarDays,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";

function TaskCard({ task, subject, onToggle, onDelete }) {
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    !task.done;

  return (
    <article className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-4 shadow-sm transition hover:shadow-md sm:p-5">
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          aria-label={task.done ? "Mark as pending" : "Complete task"}
          className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
            task.done
              ? "border-[#245B45] bg-[#245B45] text-white"
              : "border-[#A5B99A] hover:border-[#245B45]"
          }`}
        >
          {task.done && <FontAwesomeIcon icon={faCheck} size="xs" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={`break-words font-semibold ${
                  task.done
                    ? "text-[#A59A88] line-through"
                    : "text-[#493D2D]"
                }`}
              >
                {task.title}
              </h3>

              {task.description && (
                <p className="mt-1 break-words text-sm text-[#8B806E]">
                  {task.description}
                </p>
              )}
            </div>

            <button
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
              className="rounded-lg p-2 text-[#A59A88] transition hover:bg-red-50 hover:text-red-600"
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
            {subject && (
              <span className="flex items-center gap-1.5 rounded-lg bg-[#E8EDE1] px-2.5 py-1.5 text-[#245B45]">
                <FontAwesomeIcon icon={faBookOpen} />
                {subject.name}
              </span>
            )}

            {task.dueDate && (
              <span
                className={`flex items-center gap-1.5 ${
                  isOverdue ? "font-semibold text-red-600" : "text-[#8B806E]"
                }`}
              >
                <FontAwesomeIcon icon={faCalendarDays} />
                {new Date(task.dueDate).toLocaleDateString()}
                {isOverdue && " · Overdue"}
              </span>
            )}

            {task.done && (
              <span className="rounded-lg bg-[#E5EFE5] px-2.5 py-1.5 font-medium text-[#245B45]">
                Completed
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
