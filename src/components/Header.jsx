
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faMagnifyingGlass,
  faSun,
  faMoon,
  faBell,
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme, selectTheme } from "../features/ui/uiSlice";

function Header({
  title = "Dashboard",
  onMenuClick,
  onSearch,
}) {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DCCB] bg-[#FFFCF6]/95 backdrop-blur">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#173F32] hover:bg-[#F3EBDD] lg:hidden"
            aria-label="Open navigation"
          >
            <FontAwesomeIcon icon={faBars} size="lg" />
          </button>

          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold text-[#173F32] sm:text-xl">
              {title}
            </h2>

            <p className="hidden text-xs text-[#8B806E] sm:block">
              Welcome back! Ready to learn something new?
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative hidden md:block">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A59A88]"
            />

            <input
              type="search"
              placeholder="Search tasks..."
              onChange={(event) =>
                onSearch?.(event.target.value)
              }
              className="w-48 rounded-xl border border-[#E5DCCB] bg-[#F9F5EC] py-2.5 pl-10 pr-3 text-sm text-[#493D2D] outline-none transition focus:border-[#547D61] focus:ring-2 focus:ring-[#547D61]/20 lg:w-64"
            />
          </div>

          <button
            onClick={handleThemeToggle}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#547D61] transition hover:bg-[#F3EBDD]"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <FontAwesomeIcon
              icon={theme === "dark" ? faSun : faMoon}
            />
          </button>

          <button
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#547D61] transition hover:bg-[#F3EBDD]"
            aria-label="Notifications"
            title="Notifications"
          >
            <FontAwesomeIcon icon={faBell} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C47A45]" />
          </button>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A5B99A] font-bold text-[#173F32]">
            S
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
