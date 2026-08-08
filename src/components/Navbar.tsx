import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950 px-6 py-4 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="text-2xl font-black tracking-tight"
        >
          💪 <span className="text-blue-500">Free</span>Lift
        </Link>

        {/* NAVIGATION */}
        <div className="flex items-center gap-2">

          <Link
            to="/"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Home
          </Link>

          <Link
            to="/workouts"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Workouts
          </Link>

          <Link
            to="/workout-plan"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            My Plan
          </Link>

          <Link
            to="/onboarding"
            className="ml-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;