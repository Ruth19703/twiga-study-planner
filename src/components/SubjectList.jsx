
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";
import SubjectCard from "./SubjectCard";

const subjectColors = [
  "#547D61",
  "#B58A4B",
  "#6B82A8",
  "#A56D7D",
  "#8A795B",
  "#658F83",
];

function SubjectList({ onSelectSubject }) {
  const { state, dispatch } = useContext(AppContext);

  const [showForm, setShowForm] = useState(false);
  const [subjectName, setSubjectName] = useState("");

  const handleAddSubject = (event) => {
    event.preventDefault();

    const trimmedName = subjectName.trim();

    if (!trimmedName) return;

    const subject = {
      id: crypto.randomUUID(),
      name: trimmedName,
      color:
        subjectColors[
          state.subjects.length % subjectColors.length
        ],
    };

    dispatch({
      type: "ADD_SUBJECT",
      subject,
    });

    setSubjectName("");
    setShowForm(false);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#173F32]">
            My Subjects
          </h2>
          <p className="mt-1 text-sm text-[#8B806E]">
            Organize your learning by subject
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-xl bg-[#173F32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245B45]"
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Subject
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddSubject}
          className="flex flex-col gap-3 rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-4 sm:flex-row"
        >
          <input
            type="text"
            value={subjectName}
            onChange={(event) => setSubjectName(event.target.value)}
            placeholder="Enter subject name"
            maxLength={50}
            className="min-w-0 flex-1 rounded-xl border border-[#E5DCCB] bg-[#F9F5EC] px-4 py-3 text-sm text-[#493D2D] outline-none focus:border-[#547D61]"
          />

          <button
            type="submit"
            disabled={!subjectName.trim()}
            className="rounded-xl bg-[#173F32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245B45] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save Subject
          </button>
        </form>
      )}

      {state.subjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {state.subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              tasks={state.tasks}
              onClick={() => onSelectSubject?.(subject.id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#D9CEBA] bg-[#FFFCF6] px-4 py-12 text-center">
          <FontAwesomeIcon
            icon={faBookOpen}
            className="mb-3 text-3xl text-[#A5B99A]"
          />
          <p className="font-semibold text-[#493D2D]">
            No subjects yet
          </p>
          <p className="mt-1 text-sm text-[#8B806E]">
            Add your first subject to get started.
          </p>
        </div>
      )}
    </section>
  );
}

export default SubjectList;
