
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import TaskList from "../components/TaskList";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTasks,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";

function Tasks() {
  const { state, dispatch } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subjectId, setSubjectId] = useState(
    state.subjects[0]?.id || ""
  );
  const [dueDate, setDueDate] = useState("");

  const handleAddTask = (event) => {
    event.preventDefault();

    if (!title.trim() || !subjectId) return;

    dispatch({
      type: "ADD_TASK",
      task: {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        subjectId,
        dueDate,
        completed: false,
        createdAt: Date.now(),
      },
    });

    setTitle("");
    setDescription("");
    setDueDate("");
  };

  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EEDC] text-[#245B45]">
            <FontAwesomeIcon icon={faTasks} size="lg" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#173F32] sm:text-3xl">
              My Tasks
            </h1>

            <p className="mt-1 text-sm text-[#81796B]">
              Organize your assignments and study activities.
            </p>
          </div>
        </div>
      </section>

      <form
        onSubmit={handleAddTask}
        className="space-y-4 rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6"
      >
        <h2 className="text-lg font-bold text-[#173F32]">
          Add a New Task
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Task title"
            required
            className="rounded-xl border border-[#E5DCCB] bg-white px-4 py-3 text-sm outline-none focus:border-[#66816B]"
          />

          <select
            value={subjectId}
            onChange={(event) => setSubjectId(event.target.value)}
            required
            className="rounded-xl border border-[#E5DCCB] bg-white px-4 py-3 text-sm outline-none focus:border-[#66816B]"
          >
            <option value="">Choose a subject</option>

            {state.subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Task description (optional)"
            rows="3"
            className="resize-none rounded-xl border border-[#E5DCCB] bg-white px-4 py-3 text-sm outline-none focus:border-[#66816B] md:col-span-2"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="rounded-xl border border-[#E5DCCB] bg-white px-4 py-3 text-sm outline-none focus:border-[#66816B]"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-[#245B45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#173F32]"
        >
          Add Task
        </button>
      </form>

      <section className="rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#173F32]">
              All Tasks
            </h2>

            <p className="mt-1 text-sm text-[#81796B]">
              {state.tasks.length} tasks in total
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81796B]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-xl border border-[#E5DCCB] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#66816B]"
            />
          </div>
        </div>

        <TaskList search={search} />
      </section>
    </div>
  );
}

export default Tasks;
