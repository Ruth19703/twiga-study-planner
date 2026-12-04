
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faListCheck,
  faBookOpen,
  faChartColumn,
  faGraduationCap,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const navigation = [
  { name: "Dashboard", icon: faHouse, id: "dashboard" },
  { name: "My Tasks", icon: faListCheck, id: "tasks" },
  { name: "Subjects", icon: faBookOpen, id: "subjects" },
  { name: "Statistics", icon: faChartColumn, id: "statistics" },
];

function Sidebar({ activePage = "dashboard", onNavigate, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E5DCCB] bg-[#FFFCF6] transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E5DCCB] px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173F32] text-white">
              <FontAwesomeIcon icon={faGraduationCap} size="lg" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#173F32]">Twiga</h1>
              <p className="text-xs text-[#8B806E]">Study smarter</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-[#493D2D] lg:hidden"
            aria-label="Close navigation"
          >
            <FontAwesomeIcon icon={faXmark} size="lg" />
          </button>
        </div>

        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[#A59A88]">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const active = activePage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-[#173F32] text-white shadow-sm"
                      : "text-[#625747] hover:bg-[#F1EADB]"
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="w-5" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#E5DCCB] p-5">
          <div className="flex items-center gap-3 rounded-xl bg-[#F3EBDD] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A5B99A] font-bold text-[#173F32]">
              S
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#493D2D]">
                Student
              </p>
              <p className="text-xs text-[#8B806E]">Study account</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
