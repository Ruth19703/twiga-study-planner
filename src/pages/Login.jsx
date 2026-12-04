
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faEnvelope,
  faLock,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

function Login() {
  const { dispatch } = useContext(AppContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) return;

    dispatch({
      type: "LOGIN",
      user: {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: email.trim(),
      },
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3EBDD] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#E5DCCB] bg-[#FFFCF6] p-6 shadow-xl sm:p-9">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173F32] text-white">
          <FontAwesomeIcon icon={faGraduationCap} size="2x" />
        </div>

        <div className="mt-6 text-center">
          <h1 className="text-3xl font-bold text-[#173F32]">
            Welcome to Twiga
          </h1>

          <p className="mt-2 text-sm text-[#81796B]">
            Sign in and continue your learning journey.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#493D2D]">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-[#E5DCCB] bg-white px-4 py-3 text-sm outline-none focus:border-[#66816B] focus:ring-2 focus:ring-[#A5B99A]/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#493D2D]">
              Email Address
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81796B]"
              />

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="student@example.com"
                required
                className="w-full rounded-xl border border-[#E5DCCB] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#66816B] focus:ring-2 focus:ring-[#A5B99A]/30"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#493D2D]">
              Password
            </label>

            <div className="relative">
              <FontAwesomeIcon
                icon={faLock}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81796B]"
              />

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-[#E5DCCB] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#66816B] focus:ring-2 focus:ring-[#A5B99A]/30"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#245B45] px-5 py-3.5 font-semibold text-white transition hover:bg-[#173F32]"
          >
            Continue to Twiga
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#81796B]">
          Your study journey starts with one step.
        </p>
      </div>
    </main>
  );
}

export default Login;
