
import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import TaskCard from "./TaskCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";

function TaskList({ search = "" }) {
  const { state, dispatch } = useContext(AppContext);

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        state.filter === "all" ||
        (state.filter === "completed" && task.done) ||
        (state.filter === "pending" && !task.done);

      return matchesSearch && matchesFilter;
    });
  }, [state.tasks, state.filter, search]);

  const getSubject = (subjectId) =>
    state.subjects.find((subject) => subject.id === subjectId);

  return (
    <section className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#173F32]">
            Your Tasks
          </h2>
          <p className="mt-1 text-sm text-[#8B806E]">
            Manage your study activities
          </p>
        </div>

        <span className="rounded-full bg-[#E8EDE1] px-3 py-1.5 text-xs font-semibold text-[#245B45]">
          {filteredTasks.length} tasks
        </span>
      </div>

      <div className="my-5 flex flex-wrap gap-2">
        {["all", "pending", "completed"].map((filter) => (
          <button
            key={filter}
            onClick={() =>
              dispatch({ type: "SET_FILTER", filter })
            }
            className={`rounded-xl px-4 py-2 text-sm font-medium capitalize transition ${
              state.filter === filter
                ? "bg-[#173F32] text-white"
                : "bg-[#F3EBDD] text-[#625747] hover:bg-[#E9DDC9]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              subject={getSubject(task.subjectId)}
              onToggle={(id) =>
                dispatch({ type: "TOGGLE_TASK", id })
              }
              onDelete={(id) =>
                dispatch({ type: "DELETE_TASK", id })
              }
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D9CEBA] px-4 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EBDD] text-[#547D61]">
              <FontAwesomeIcon icon={faClipboardList} size="xl" />
            </div>

            <h3 className="font-semibold text-[#493D2D]">
              No tasks found
            </h3>

            <p className="mt-1 text-sm text-[#8B806E]">
              Add a new task or change your search and filters.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TaskList;
