import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type Exercise = {
  name: string;
  muscle: string;
  sets: number;
  reps: string;
  rest: number;
  type: "strength" | "cardio" | "hiit" | "stretch";
};

const workoutLibrary: Record<string, Exercise[]> = {
  Chest: [
    { name: "Dumbbell Bench Press", muscle: "Chest", sets: 3, reps: "8–12", rest: 90, type: "strength" },
    { name: "Dumbbell Floor Press", muscle: "Chest", sets: 3, reps: "10–12", rest: 75, type: "strength" },
    { name: "Dumbbell Fly", muscle: "Chest", sets: 3, reps: "10–15", rest: 60, type: "strength" },
  ],

  Biceps: [
    { name: "Dumbbell Bicep Curl", muscle: "Biceps", sets: 3, reps: "10–12", rest: 60, type: "strength" },
    { name: "Hammer Curl", muscle: "Biceps", sets: 3, reps: "10–12", rest: 60, type: "strength" },
    { name: "Concentration Curl", muscle: "Biceps", sets: 3, reps: "10–12", rest: 60, type: "strength" },
  ],

  Abs: [
    { name: "Dumbbell Russian Twist", muscle: "Abs", sets: 3, reps: "16–20", rest: 45, type: "strength" },
    { name: "Dumbbell Sit-Up", muscle: "Abs", sets: 3, reps: "10–15", rest: 45, type: "strength" },
    { name: "Dumbbell Dead Bug", muscle: "Abs", sets: 3, reps: "10–12", rest: 45, type: "strength" },
  ],

  "Total Body": [
    { name: "Dumbbell Thruster", muscle: "Full Body", sets: 3, reps: "10–12", rest: 90, type: "strength" },
    { name: "Dumbbell Clean to Press", muscle: "Full Body", sets: 3, reps: "8–10", rest: 90, type: "strength" },
    { name: "Dumbbell Squat to Row", muscle: "Full Body", sets: 3, reps: "10–12", rest: 75, type: "strength" },
  ],

  Cardio: [
    { name: "Dumbbell March", muscle: "Cardio", sets: 3, reps: "60 sec", rest: 30, type: "cardio" },
    { name: "Dumbbell Step-Up", muscle: "Cardio", sets: 3, reps: "45 sec", rest: 30, type: "cardio" },
    { name: "Dumbbell Farmer Walk", muscle: "Cardio", sets: 3, reps: "60 sec", rest: 30, type: "cardio" },
  ],

  HIIT: [
    { name: "Dumbbell Squat to Press", muscle: "Full Body", sets: 4, reps: "30 sec", rest: 30, type: "hiit" },
    { name: "Dumbbell High Pull", muscle: "Full Body", sets: 4, reps: "30 sec", rest: 30, type: "hiit" },
    { name: "Mountain Climbers", muscle: "Full Body", sets: 4, reps: "30 sec", rest: 30, type: "hiit" },
  ],

  Triceps: [
    { name: "Dumbbell Overhead Tricep Extension", muscle: "Triceps", sets: 3, reps: "10–15", rest: 60, type: "strength" },
    { name: "Dumbbell Tricep Kickback", muscle: "Triceps", sets: 3, reps: "10–15", rest: 60, type: "strength" },
    { name: "Dumbbell Floor Skull Crusher", muscle: "Triceps", sets: 3, reps: "10–12", rest: 75, type: "strength" },
  ],

  Shoulders: [
    { name: "Dumbbell Shoulder Press", muscle: "Shoulders", sets: 3, reps: "8–12", rest: 90, type: "strength" },
    { name: "Dumbbell Lateral Raise", muscle: "Shoulders", sets: 3, reps: "12–15", rest: 60, type: "strength" },
    { name: "Dumbbell Rear Delt Fly", muscle: "Shoulders", sets: 3, reps: "12–15", rest: 60, type: "strength" },
  ],

  Legs: [
    { name: "Dumbbell Goblet Squat", muscle: "Legs", sets: 3, reps: "10–15", rest: 90, type: "strength" },
    { name: "Dumbbell Romanian Deadlift", muscle: "Legs", sets: 3, reps: "8–12", rest: 90, type: "strength" },
    { name: "Dumbbell Reverse Lunge", muscle: "Legs", sets: 3, reps: "10–12", rest: 75, type: "strength" },
  ],

  Back: [
    { name: "Dumbbell Bent-Over Row", muscle: "Back", sets: 3, reps: "8–12", rest: 90, type: "strength" },
    { name: "One-Arm Dumbbell Row", muscle: "Back", sets: 3, reps: "10–12", rest: 75, type: "strength" },
    { name: "Dumbbell Reverse Fly", muscle: "Back", sets: 3, reps: "12–15", rest: 60, type: "strength" },
  ],

  Forearms: [
    { name: "Dumbbell Wrist Curl", muscle: "Forearms", sets: 3, reps: "15–20", rest: 45, type: "strength" },
    { name: "Dumbbell Reverse Wrist Curl", muscle: "Forearms", sets: 3, reps: "15–20", rest: 45, type: "strength" },
    { name: "Dumbbell Farmer Hold", muscle: "Forearms", sets: 3, reps: "30–45 sec", rest: 60, type: "strength" },
  ],

  Planks: [
    { name: "Dumbbell Plank Drag", muscle: "Core", sets: 3, reps: "8–12 / side", rest: 45, type: "strength" },
    { name: "Weighted Plank", muscle: "Core", sets: 3, reps: "30–45 sec", rest: 45, type: "strength" },
    { name: "Plank Shoulder Tap", muscle: "Core", sets: 3, reps: "10–15 / side", rest: 45, type: "strength" },
  ],

  "Upper Body Stretch": [
    { name: "Chest Opener Stretch", muscle: "Upper Body", sets: 2, reps: "30 sec", rest: 20, type: "stretch" },
    { name: "Shoulder Cross-Body Stretch", muscle: "Upper Body", sets: 2, reps: "30 sec / side", rest: 20, type: "stretch" },
    { name: "Upper Back Stretch", muscle: "Upper Body", sets: 2, reps: "30 sec", rest: 20, type: "stretch" },
  ],

  "Lower Body Stretch": [
    { name: "Standing Quad Stretch", muscle: "Lower Body", sets: 2, reps: "30 sec / side", rest: 20, type: "stretch" },
    { name: "Hamstring Stretch", muscle: "Lower Body", sets: 2, reps: "30 sec / side", rest: 20, type: "stretch" },
    { name: "Hip Flexor Stretch", muscle: "Lower Body", sets: 2, reps: "30 sec / side", rest: 20, type: "stretch" },
  ],
};

const categories = Object.keys(workoutLibrary);

const categoryImages: Record<string, string> = {
  Chest: "/workout-images/chest.jpg",
  Back: "/workout-images/back.jpg",
  Shoulders: "/workout-images/shoulders.jpg",
  Biceps: "/workout-images/biceps.jpg",
  Triceps: "/workout-images/triceps.jpg",
  Forearms: "/workout-images/forearms.jpg",
  Abs: "/workout-images/abs.jpg",
  Legs: "/workout-images/legs.jpg",
  "Total Body": "/workout-images/total-body.jpg",
  Cardio: "/workout-images/cardio.jpg",
  HIIT: "/workout-images/hiit.jpg",
  Planks: "/workout-images/planks.jpg",
  "Upper Body Stretch": "/workout-images/upper-body-stretch.jpg",
  "Lower Body Stretch": "/workout-images/lower-body-stretch.jpg",
};

const descriptions: Record<string, string> = {
  Chest: "Build your chest with dumbbell pressing and fly movements.",
  Back: "Build a stronger back with rows and rear-delt movements.",
  Shoulders: "Develop stronger shoulders with focused dumbbell work.",
  Biceps: "Train your arms with curls and controlled movements.",
  Triceps: "Build stronger triceps with extensions and kickbacks.",
  Forearms: "Strengthen your grip and build your forearms.",
  Abs: "Train your core with weighted abdominal exercises.",
  Legs: "Build lower-body strength with squats, lunges and hinges.",
  "Total Body": "Train your entire body with compound movements.",
  Cardio: "Raise your heart rate and keep your whole body active.",
  HIIT: "Short, intense workouts for conditioning and fitness.",
  Planks: "Build core stability with controlled plank variations.",
  "Upper Body Stretch": "Improve upper-body mobility and recovery.",
  "Lower Body Stretch": "Improve lower-body mobility and flexibility.",
};

const typeLabels: Record<string, string> = {
  strength: "Strength",
  cardio: "Cardio",
  hiit: "HIIT",
  stretch: "Mobility",
};

function WorkoutLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("Chest");
  const [search, setSearch] = useState("");

  const selectedExercises = workoutLibrary[selectedCategory];

  const allExercises = useMemo(() => {
    return categories.flatMap((category) =>
      workoutLibrary[category].map((exercise) => ({
        ...exercise,
        category,
      }))
    );
  }, []);

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return [];

    return allExercises.filter((exercise) => {
      return (
        exercise.name.toLowerCase().includes(query) ||
        exercise.muscle.toLowerCase().includes(query) ||
        exercise.type.toLowerCase().includes(query) ||
        exercise.category.toLowerCase().includes(query)
      );
    });
  }, [search, allExercises]);

  const isSearching = search.trim().length > 0;

  const startWorkout = (category: string) => {
    const exercises = workoutLibrary[category];

    if (!exercises) {
      console.error(
        `Workout category "${category}" was not found.`
      );
      return;
    }

    localStorage.setItem(
      "freelift-current-workout",
      JSON.stringify(exercises)
    );

    localStorage.setItem(
      "freelift-current-category",
      category
    );

    window.location.href = "/workout";
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}

      <header className="border-b border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link to="/" className="text-2xl font-black tracking-tight">
            Free<span className="text-blue-500">Lift</span>
          </Link>

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-blue-400">
            Workout Library
          </span>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* HERO */}

        <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 sm:p-10">

          <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-500">
            Train smarter
          </p>

          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
            What do you want
            <span className="text-blue-500"> to train?</span>
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            Choose a body part or workout style and build your session.
          </p>

          {/* SEARCH */}

          <div className="mt-8 max-w-2xl">

            <div className="flex items-center rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 transition focus-within:border-blue-500">

              <span className="mr-3 text-slate-500">
                Search
              </span>

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Try “shoulder”, “curl”, “abs”..."
                className="w-full bg-transparent text-sm font-medium text-white outline-none placeholder:text-slate-600"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="ml-3 text-xs font-bold text-slate-500 hover:text-white"
                >
                  Clear
                </button>
              )}

            </div>

            {isSearching && (
              <p className="mt-3 text-sm text-slate-500">
                {searchResults.length} result
                {searchResults.length === 1 ? "" : "s"} found
              </p>
            )}

          </div>

        </section>

        {/* SEARCH RESULTS */}

        {isSearching ? (

          <section className="mt-12">

            <div className="mb-6">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                Search
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Results for “{search}”
              </h2>
            </div>

            {searchResults.length === 0 ? (

              <div className="rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">

                <h3 className="text-xl font-black">
                  Nothing found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try searching for a body part, exercise or training style.
                </p>

              </div>

            ) : (

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                {searchResults.map((exercise) => (

                  <article
                    key={`${exercise.category}-${exercise.name}`}
                    className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"
                  >

                    <div className="relative aspect-[16/9] overflow-hidden">

                      <img
                        src={categoryImages[exercise.category]}
                        alt={exercise.name}
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent p-4 pt-12">

                        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-black">
                          {exercise.category}
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <div className="flex items-start justify-between gap-3">

                        <h3 className="text-lg font-black">
                          {exercise.name}
                        </h3>

                        <span className="shrink-0 rounded-full bg-slate-800 px-3 py-1 text-[10px] font-black uppercase text-blue-400">
                          {typeLabels[exercise.type]}
                        </span>

                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-2">

                        <Stat label="Sets" value={exercise.sets} />
                        <Stat label="Reps" value={exercise.reps} />
                        <Stat label="Rest" value={`${exercise.rest}s`} />

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </section>

        ) : (

          <>
            {/* CATEGORY GRID */}

            <section className="mt-12">

              <div className="flex items-end justify-between">

                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                    Explore
                  </p>

                  <h2 className="mt-2 text-3xl font-black">
                    Choose your focus
                  </h2>
                </div>

                <p className="hidden text-sm text-slate-600 sm:block">
                  {categories.length} options
                </p>

              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

                {categories.map((category) => {

                  const selected =
                    selectedCategory === category;

                  return (
                    <button
                      key={category}
                      onClick={() =>
                        setSelectedCategory(category)
                      }
                      className={`group overflow-hidden rounded-3xl border text-left transition duration-300 ${
                        selected
                          ? "border-blue-500 ring-2 ring-blue-500/20"
                          : "border-slate-800 hover:-translate-y-1 hover:border-slate-700"
                      }`}
                    >

                      {/* FIXED IMAGE AREA */}

                      <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">

                        <img
                          src={categoryImages[category]}
                          alt={category}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                        {selected && (
                          <span className="absolute right-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                            Selected
                          </span>
                        )}

                        <div className="absolute bottom-4 left-4 right-4">

                          <h3 className="text-base font-black leading-tight text-white sm:text-lg">
                            {category}
                          </h3>

                          <p className="mt-1 text-xs text-slate-300">
                            {workoutLibrary[category].length} exercises
                          </p>

                        </div>

                      </div>

                    </button>
                  );
                })}

              </div>

            </section>

            {/* SELECTED WORKOUT */}

            <section className="mt-14">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                    Selected focus
                  </p>

                  <h2 className="mt-2 text-4xl font-black">
                    {selectedCategory}
                  </h2>

                  <p className="mt-2 max-w-xl text-slate-500">
                    {descriptions[selectedCategory]}
                  </p>
                </div>

                <span className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-400">
                  {selectedExercises.length} exercises
                </span>

              </div>

              {/* EXERCISE CARDS */}

              <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                {selectedExercises.map((exercise) => (

                  <article
                    key={exercise.name}
                    className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-1 hover:border-slate-700"
                  >

                    <div className="relative aspect-[16/9] overflow-hidden">

                      <img
                        src={categoryImages[selectedCategory]}
                        alt={exercise.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent p-5 pt-16">

                        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-black">
                          {exercise.muscle}
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <div className="flex items-start justify-between gap-3">

                        <h3 className="text-xl font-black leading-tight">
                          {exercise.name}
                        </h3>

                        <span className="shrink-0 rounded-full bg-slate-800 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-blue-400">
                          {typeLabels[exercise.type]}
                        </span>

                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-2">

                        <Stat label="Sets" value={exercise.sets} />
                        <Stat label="Reps" value={exercise.reps} />
                        <Stat label="Rest" value={`${exercise.rest}s`} />

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            </section>

            {/* START WORKOUT */}

            <section className="mt-14">

              <div className="flex flex-col justify-between gap-6 rounded-3xl border border-blue-500/20 bg-blue-500/5 p-7 sm:flex-row sm:items-center">

                <div>

                  <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                    Ready?
                  </p>

                  <h2 className="mt-2 text-2xl font-black">
                    Start your {selectedCategory} workout
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    {selectedExercises.length} exercises ready to go.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    startWorkout(selectedCategory)
                  }
                  className="rounded-2xl bg-blue-600 px-8 py-4 text-center text-sm font-black transition hover:bg-blue-500"
                >
                  Start Workout →
                </button>

              </div>

            </section>
          </>
        )}

        <p className="pb-8 pt-12 text-center text-xs text-slate-700">
          FreeLift · Train smarter. Pay nothing.
        </p>

      </div>
    </main>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl bg-slate-800/70 p-3 text-center">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-black text-white">
        {value}
      </p>
    </div>
  );
}

export default WorkoutLibrary;