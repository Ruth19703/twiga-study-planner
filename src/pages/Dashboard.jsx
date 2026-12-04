
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import StatCard from "../components/StatCard";
import TimerDisplay from "../components/TimerDisplay";
import TaskList from "../components/TaskList";
import SubjectList from "../components/SubjectList";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faTasks,
  faCheckCircle,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

function Dashboard() {
  const { state } = useContext(AppContext);

  const totalTasks = state.tasks.length;
  const completedTasks = state.tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const totalStudySeconds = state.sessions.reduce(
    (total, session) => total + (session.duration || 0),
    0
  );

  const studyHours = Math.floor(totalStudySeconds / 3600);
  const studyMinutes = Math.floor((totalStudySeconds % 3600) / 60);

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      description: "All your study tasks",
      icon: faTasks,
      color: "green",
    },
    {
      title: "Completed",
      value: completedTasks,
      description: "Tasks finished",
      icon: faCheckCircle,
      color: "gold",
    },
    {
      title: "Pending",
      value: pendingTasks,
      description: "Tasks remaining",
      icon: faBookOpen,
      color: "sage",
    },
    {
      title: "Study Time",
      value: `${studyHours}h ${studyMinutes}m`,
      description: "Recorded study time",
      icon: faClock,
      color: "brown",
    },
  ];

  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-medium text-[#66816B]">
          YOUR LEARNING SPACE
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#173F32] sm:text-3xl">
          Welcome back, Student!
        </h1>

        <p className="mt-2 text-sm text-[#756F63] sm:text-base">
          Stay organized, keep learning, and make progress every day.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <TimerDisplay />

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#173F32]">
              Recent Tasks
            </h2>

            <p className="mt-1 text-sm text-[#81796B]">
              Keep track of your learning activities.
            </p>
          </div>

          <TaskList />
        </div>

        <div className="min-w-0 rounded-2xl border border-[#E5DCCB] bg-[#FFFCF6] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#173F32]">
              Your Subjects
            </h2>

            <p className="mt-1 text-sm text-[#81796B]">
              Monitor your progress across subjects.
            </p>
          </div>

          <SubjectList />
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
