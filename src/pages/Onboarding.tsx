import { useState } from "react";
import { useNavigate } from "react-router-dom";

const bodyParts = [
  { name: "Chest", emoji: "🫀" },
  { name: "Back", emoji: "🔙" },
  { name: "Shoulders", emoji: "💪" },
  { name: "Biceps", emoji: "💪" },
  { name: "Triceps", emoji: "💪" },
  { name: "Forearms", emoji: "✊" },
  { name: "Abs", emoji: "🔥" },
  { name: "Legs", emoji: "🦵" },
  { name: "Total Body", emoji: "🏋️" },
  { name: "Cardio", emoji: "❤️" },
  { name: "HIIT", emoji: "⚡" },
  { name: "Planks", emoji: "🧱" },
  { name: "Upper Body Stretch", emoji: "🙆" },
  { name: "Lower Body Stretch", emoji: "🧘" },
];

function Onboarding() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [equipment, setEquipment] = useState("Dumbbells");

  const [goal, setGoal] = useState("Build Muscle");

  const [daysPerWeek, setDaysPerWeek] = useState(4);

  const [priorities, setPriorities] = useState<string[]>([]);

  const togglePriority = (bodyPart: string) => {
    setPriorities((current) => {
      if (current.includes(bodyPart)) {
        return current.filter((item) => item !== bodyPart);
      }

      if (current.length >= 7) {
        return current;
      }

      return [...current, bodyPart];
    });
  };

  const getPriorityNumber = (bodyPart: string) => {
    const index = priorities.indexOf(bodyPart);

    if (index === -1) {
      return null;
    }

    return index + 1;
  };

  const nextStep = () => {
    setStep((current) => current + 1);
  };

  const previousStep = () => {
    setStep((current) => current - 1);
  };

  const finishOnboarding = () => {
    const profile = {
      equipment,
      goal,
      daysPerWeek,
      priorities,
    };

    /*
     * Save the user's choices so the Workout Plan can use them.
     */
    localStorage.setItem(
      "freelift-profile",
      JSON.stringify(profile)
    );

    localStorage.setItem(
      "freelift-user-profile",
      JSON.stringify(profile)
    );

    localStorage.setItem(
      "freelift-priorities",
      JSON.stringify(priorities)
    );

    localStorage.setItem(
      "freelift-equipment",
      equipment
    );

    localStorage.setItem(
      "freelift-goal",
      goal
    );

    localStorage.setItem(
      "freelift-days",
      String(daysPerWeek)
    );

    navigate("/workout-plan");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">

      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <div className="text-center">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-500">
            FreeLift Setup
          </p>

          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            Build your plan.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Tell us how you train and we'll build your workouts around you.
          </p>

        </div>

        {/* PROGRESS */}

        <div className="mx-auto mt-10 max-w-xl">

          <div className="flex items-center justify-between text-xs font-bold text-slate-500">

            <span
              className={
                step >= 1 ? "text-blue-400" : ""
              }
            >
              Equipment
            </span>

            <span
              className={
                step >= 2 ? "text-blue-400" : ""
              }
            >
              Goal
            </span>

            <span
              className={
                step >= 3 ? "text-blue-400" : ""
              }
            >
              Schedule
            </span>

            <span
              className={
                step >= 4 ? "text-blue-400" : ""
              }
            >
              Priorities
            </span>

          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">

            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{
                width: `${step * 25}%`,
              }}
            />

          </div>

        </div>

        {/* STEP 1 */}

        {step === 1 && (
          <section className="mx-auto mt-12 max-w-2xl">

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

              <div className="text-4xl">
                🏋️
              </div>

              <h2 className="mt-5 text-3xl font-black">
                What equipment do you have?
              </h2>

              <p className="mt-3 text-slate-400">
                We'll build your workouts around the equipment you actually own.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                {[
                  "Dumbbells",
                  "Bodyweight",
                  "Dumbbells + Bodyweight",
                  "Full Gym",
                ].map((item) => (

                  <button
                    key={item}
                    onClick={() => setEquipment(item)}
                    className={`rounded-2xl border p-5 text-left font-bold transition ${
                      equipment === item
                        ? "border-blue-500 bg-blue-500/10 text-blue-400"
                        : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {equipment === item ? "✓ " : ""}
                    {item}
                  </button>

                ))}

              </div>

              <button
                onClick={nextStep}
                className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500"
              >
                Continue →
              </button>

            </div>

          </section>
        )}

        {/* STEP 2 */}

        {step === 2 && (
          <section className="mx-auto mt-12 max-w-2xl">

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

              <div className="text-4xl">
                🎯
              </div>

              <h2 className="mt-5 text-3xl font-black">
                What's your main goal?
              </h2>

              <p className="mt-3 text-slate-400">
                This helps FreeLift choose the right training style.
              </p>

              <div className="mt-8 space-y-3">

                {[
                  {
                    name: "Build Muscle",
                    emoji: "💪",
                  },
                  {
                    name: "Lose Fat",
                    emoji: "🔥",
                  },
                  {
                    name: "Get Stronger",
                    emoji: "🏋️",
                  },
                  {
                    name: "Improve Fitness",
                    emoji: "❤️",
                  },
                ].map((item) => (

                  <button
                    key={item.name}
                    onClick={() => setGoal(item.name)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${
                      goal === item.name
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-slate-700 bg-slate-950 hover:border-slate-500"
                    }`}
                  >

                    <span className="text-2xl">
                      {item.emoji}
                    </span>

                    <span className="font-bold">
                      {item.name}
                    </span>

                    {goal === item.name && (
                      <span className="ml-auto text-blue-400">
                        ✓
                      </span>
                    )}

                  </button>

                ))}

              </div>

              <div className="mt-8 flex gap-3">

                <button
                  onClick={previousStep}
                  className="w-1/3 rounded-xl border border-slate-700 px-6 py-4 font-bold text-slate-300 hover:bg-slate-800"
                >
                  ← Back
                </button>

                <button
                  onClick={nextStep}
                  className="w-2/3 rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500"
                >
                  Continue →
                </button>

              </div>

            </div>

          </section>
        )}

        {/* STEP 3 */}

        {step === 3 && (
          <section className="mx-auto mt-12 max-w-2xl">

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

              <div className="text-4xl">
                📅
              </div>

              <h2 className="mt-5 text-3xl font-black">
                How often can you train?
              </h2>

              <p className="mt-3 text-slate-400">
                Pick the number of days you can realistically stick to.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">

                {[2, 3, 4, 5, 6, 7].map((days) => (

                  <button
                    key={days}
                    onClick={() => setDaysPerWeek(days)}
                    className={`rounded-2xl border p-5 transition ${
                      daysPerWeek === days
                        ? "border-blue-500 bg-blue-500/10 text-blue-400"
                        : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                    }`}
                  >

                    <div className="text-3xl font-black">
                      {days}
                    </div>

                    <div className="mt-1 text-xs font-semibold text-slate-500">
                      {days === 1 ? "day" : "days"} / week
                    </div>

                  </button>

                ))}

              </div>

              <div className="mt-8 flex gap-3">

                <button
                  onClick={previousStep}
                  className="w-1/3 rounded-xl border border-slate-700 px-6 py-4 font-bold text-slate-300 hover:bg-slate-800"
                >
                  ← Back
                </button>

                <button
                  onClick={nextStep}
                  className="w-2/3 rounded-xl bg-blue-600 px-6 py-4 font-bold hover:bg-blue-500"
                >
                  Continue →
                </button>

              </div>

            </div>

          </section>
        )}

        {/* STEP 4 — PRIORITIES */}

        {step === 4 && (
          <section className="mx-auto mt-12 max-w-5xl">

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

              <div className="text-4xl">
                🎯
              </div>

              <h2 className="mt-5 text-3xl font-black sm:text-4xl">
                Rank your priorities.
              </h2>

              <p className="mt-3 max-w-2xl text-slate-400">
                Choose your top 7. The order you select them becomes their
                training priority.
              </p>

              <div className="mt-4 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">

                <p className="text-sm font-semibold text-blue-400">
                  1 = highest priority
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Tap the body parts in the order you want FreeLift to
                  prioritize them.
                </p>

              </div>

              {/* CURRENT PRIORITIES */}

              {priorities.length > 0 && (
                <div className="mt-8">

                  <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                    Your priorities
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3">

                    {priorities.map((priority, index) => (

                      <button
                        key={priority}
                        onClick={() => togglePriority(priority)}
                        className="flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-bold text-blue-400 hover:bg-blue-500/20"
                      >

                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                          {index + 1}
                        </span>

                        {priority}

                        <span className="text-slate-500">
                          ×
                        </span>

                      </button>

                    ))}

                  </div>

                </div>
              )}

              {/* BODY PARTS */}

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                {bodyParts.map((bodyPart) => {

                  const priorityNumber =
                    getPriorityNumber(bodyPart.name);

                  const isSelected =
                    priorityNumber !== null;

                  return (
                    <button
                      key={bodyPart.name}
                      onClick={() =>
                        togglePriority(bodyPart.name)
                      }
                      className={`relative flex items-center gap-4 rounded-2xl border p-5 text-left transition ${
                        isSelected
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-slate-700 bg-slate-950 hover:border-slate-500"
                      }`}
                    >

                      <span className="text-2xl">
                        {bodyPart.emoji}
                      </span>

                      <span
                        className={`font-bold ${
                          isSelected
                            ? "text-blue-400"
                            : "text-slate-300"
                        }`}
                      >
                        {bodyPart.name}
                      </span>

                      {isSelected && (
                        <span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">
                          {priorityNumber}
                        </span>
                      )}

                    </button>
                  );
                })}

              </div>

              {/* BOTTOM */}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <button
                  onClick={previousStep}
                  className="rounded-xl border border-slate-700 px-6 py-4 font-bold text-slate-300 hover:bg-slate-800"
                >
                  ← Back
                </button>

                <button
                  onClick={finishOnboarding}
                  disabled={priorities.length < 7}
                  className={`flex-1 rounded-xl px-6 py-4 font-bold transition ${
                    priorities.length === 7
                      ? "bg-blue-600 text-white hover:bg-blue-500"
                      : "cursor-not-allowed bg-slate-800 text-slate-500"
                  }`}
                >
                  {priorities.length < 7
                    ? `Choose ${
                        7 - priorities.length
                      } more`
                    : "Build My Workout →"}
                </button>

              </div>

            </div>

          </section>
        )}

      </div>

    </main>
  );
}

export default Onboarding;