import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          🏋️ 100% Free • No Subscription
        </div>

        <h1 className="max-w-4xl text-5xl font-black tracking-tight sm:text-7xl">
          Train Smarter.
          <span className="block text-blue-500">Pay Nothing.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
          Your personalized dumbbell workout coach. Build workouts around
          your equipment, goals, priorities, and schedule.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/onboarding"
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-500"
          >
            Start My Workout
          </Link>

          <Link
            to="/onboarding"
            className="rounded-xl border border-slate-700 px-8 py-4 font-semibold transition hover:border-blue-500 hover:text-blue-400"
          >
            Build My Plan
          </Link>
        </div>

        <div className="mt-16 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="text-3xl">🏋️</div>
            <h3 className="mt-3 font-bold">Your Equipment</h3>
            <p className="mt-2 text-sm text-slate-400">
              Workouts based on the dumbbells you actually own.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="text-3xl">🎯</div>
            <h3 className="mt-3 font-bold">Your Priorities</h3>
            <p className="mt-2 text-sm text-slate-400">
              Choose the muscles you want to focus on most.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="text-3xl">⏱️</div>
            <h3 className="mt-3 font-bold">Your Schedule</h3>
            <p className="mt-2 text-sm text-slate-400">
              Get a plan that fits the days you can actually train.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;