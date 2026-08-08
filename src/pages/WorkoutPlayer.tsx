import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ExerciseVideo from "../components/ExerciseVideo";

type WorkoutExercise = {
  name: string;
  muscle: string;
  duration: number;
  rest: number;
};

type WorkoutData = {
  category: string;
  exercises: WorkoutExercise[];
};

const WORK_TIME = 50;
const REST_TIME = 30;

/* =========================================================
   WORKOUT ROUTINES
========================================================= */

const workoutRoutines: Record<string, string[]> = {
  Chest: [
    "Dumbbell Bench Press",
    "Dumbbell Floor Press",
    "Dumbbell Fly",
    "Dumbbell Squeeze Press",
    "Dumbbell Pullover",
    "Dumbbell Push-Up",
    "Dumbbell Crush Press",
    "Dumbbell Floor Fly",
  ],

  Back: [
    "Dumbbell Bent-Over Row",
    "One-Arm Dumbbell Row",
    "Dumbbell Reverse Fly",
    "Dumbbell Pullover",
    "Dumbbell Renegade Row",
    "Dumbbell Dead Row",
    "Dumbbell High Row",
    "Dumbbell Shrug",
  ],

  Shoulders: [
    "Dumbbell Shoulder Press",
    "Dumbbell Lateral Raise",
    "Dumbbell Front Raise",
    "Dumbbell Rear Delt Fly",
    "Dumbbell Arnold Press",
    "Dumbbell Upright Row",
    "Dumbbell Y Raise",
    "Dumbbell Around-the-World",
  ],

  Biceps: [
    "Dumbbell Bicep Curl",
    "Hammer Curl",
    "Concentration Curl",
    "Alternating Curl",
    "Incline Dumbbell Curl",
    "Cross-Body Hammer Curl",
    "Zottman Curl",
    "Dumbbell Drag Curl",
  ],

  Triceps: [
    "Dumbbell Overhead Tricep Extension",
    "Dumbbell Tricep Kickback",
    "Dumbbell Floor Skull Crusher",
    "Dumbbell Tate Press",
    "Close-Grip Dumbbell Press",
    "Single-Arm Tricep Extension",
    "Dumbbell JM Press",
    "Dumbbell Tricep Press",
  ],

  Forearms: [
    "Dumbbell Wrist Curl",
    "Dumbbell Reverse Wrist Curl",
    "Dumbbell Farmer Hold",
    "Dumbbell Hammer Curl",
    "Dumbbell Reverse Curl",
    "Dumbbell Finger Curl",
    "Dumbbell Wrist Extension",
    "Dumbbell Grip Hold",
  ],

  Abs: [
    "Dumbbell Russian Twist",
    "Dumbbell Sit-Up",
    "Dumbbell Dead Bug",
    "Dumbbell Leg Raise",
    "Weighted Crunch",
    "Dumbbell Toe Touch",
    "Dumbbell Side Bend",
    "Dumbbell Hollow Hold",
  ],

  Legs: [
    "Dumbbell Goblet Squat",
    "Dumbbell Romanian Deadlift",
    "Dumbbell Reverse Lunge",
    "Dumbbell Bulgarian Split Squat",
    "Dumbbell Sumo Squat",
    "Dumbbell Walking Lunge",
    "Dumbbell Calf Raise",
    "Dumbbell Step-Up",
  ],

  "Total Body": [
    "Dumbbell Thruster",
    "Dumbbell Clean to Press",
    "Dumbbell Squat to Row",
    "Dumbbell Renegade Row",
    "Dumbbell Romanian Deadlift",
    "Dumbbell Reverse Lunge",
    "Dumbbell Push Press",
    "Dumbbell Farmer Walk",
  ],

  Cardio: [
    "Dumbbell March",
    "Dumbbell Step-Up",
    "Dumbbell Farmer Walk",
    "Dumbbell High Knees",
    "Dumbbell Squat",
    "Dumbbell Shadow Boxing",
    "Dumbbell Lateral Step",
    "Dumbbell Fast Feet",
  ],

  HIIT: [
    "Dumbbell Squat to Press",
    "Dumbbell High Pull",
    "Mountain Climbers",
    "Dumbbell Burpee",
    "Dumbbell Thruster",
    "High Knees",
    "Dumbbell Renegade Row",
    "Dumbbell Jump Squat",
  ],

  Planks: [
    "Weighted Plank",
    "Dumbbell Plank Drag",
    "Plank Shoulder Tap",
    "Dumbbell Side Plank",
    "Plank Dumbbell Row",
    "Extended Plank",
    "Plank Knee Drive",
    "Forearm Plank",
  ],

  "Upper Body Stretch": [
    "Chest Opener Stretch",
    "Shoulder Cross-Body Stretch",
    "Upper Back Stretch",
    "Overhead Tricep Stretch",
    "Bicep Wall Stretch",
    "Lat Stretch",
    "Neck and Shoulder Stretch",
    "Arm Circles",
  ],

  "Lower Body Stretch": [
    "Standing Quad Stretch",
    "Hamstring Stretch",
    "Hip Flexor Stretch",
    "Standing Calf Stretch",
    "Figure Four Stretch",
    "Adductor Stretch",
    "Glute Stretch",
    "Seated Forward Fold",
  ],
};

/* =========================================================
   FREE50 LOCAL ANIMATIONS
   public/exercises/Free50/
========================================================= */

const localAnimations: Record<string, string> = {
  "Dumbbell Bulgarian Split Squat":
    "/exercises/Free50/0063.mp4",

  "Dumbbell Goblet Squat":
    "/exercises/Free50/0064.mp4",

  "Dumbbell Jump Squat":
    "/exercises/Free50/0066.mp4",

  "Dumbbell Step-Up":
    "/exercises/Free50/0081.mp4",

  "Dumbbell Arnold Press":
    "/exercises/Free50/0087.mp4",

  "Dumbbell Upright Row":
    "/exercises/Free50/0091.mp4",

  "Dumbbell Front Raise":
    "/exercises/Free50/0092.mp4",

  "Dumbbell Lateral Raise":
    "/exercises/Free50/0096.mp4",
};

/* =========================================================
   HELPERS
========================================================= */

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return `${minutes}:${remaining
    .toString()
    .padStart(2, "0")}`;
}

function getCategory() {
  try {
    return (
      localStorage.getItem(
        "freelift-current-category"
      ) || "Total Body"
    );
  } catch {
    return "Total Body";
  }
}

function buildWorkout(category: string): WorkoutData {
  const names =
    workoutRoutines[category] ||
    workoutRoutines["Total Body"];

  return {
    category,
    exercises: names.map((name) => ({
      name,
      muscle:
        category === "Total Body"
          ? "Full Body"
          : category,
      duration: WORK_TIME,
      rest: REST_TIME,
    })),
  };
}

/* =========================================================
   WORKOUT PLAYER
========================================================= */

function WorkoutPlayer() {
  const category = getCategory();

  const workout = useMemo(
    () => buildWorkout(category),
    [category]
  );

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [phase, setPhase] =
    useState<"work" | "rest" | "finished">(
      "work"
    );

  const [timeLeft, setTimeLeft] =
    useState(WORK_TIME);

  const [isPaused, setIsPaused] =
    useState(false);

  const [started, setStarted] =
    useState(false);

  const [showInstructions, setShowInstructions] =
    useState(true);

  const currentExercise =
    workout.exercises[currentIndex];

  const totalExercises =
    workout.exercises.length;

  const localAnimation =
    localAnimations[currentExercise.name];

  const progress =
    phase === "finished"
      ? 100
      : ((currentIndex +
          (phase === "rest" ? 0.7 : 0)) /
          totalExercises) *
        100;

  /* =======================================================
     TIMER
  ======================================================= */

  useEffect(() => {
    if (
      !started ||
      isPaused ||
      phase === "finished"
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime > 1) {
          return previousTime - 1;
        }

        if (phase === "work") {
          setPhase("rest");
          return REST_TIME;
        }

        if (currentIndex < totalExercises - 1) {
          setCurrentIndex(
            (previousIndex) =>
              previousIndex + 1
          );

          setPhase("work");

          return WORK_TIME;
        }

        setPhase("finished");

        return 0;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    started,
    isPaused,
    phase,
    currentIndex,
    totalExercises,
  ]);

  /* =======================================================
     CONTROLS
  ======================================================= */

  const startWorkout = () => {
    setStarted(true);
    setIsPaused(false);
  };

  const pauseWorkout = () => {
    setIsPaused(
      (previous) => !previous
    );
  };

  const skipPhase = () => {
    if (phase === "work") {
      setPhase("rest");
      setTimeLeft(REST_TIME);
      return;
    }

    if (currentIndex < totalExercises - 1) {
      setCurrentIndex(
        (previousIndex) =>
          previousIndex + 1
      );

      setPhase("work");
      setTimeLeft(WORK_TIME);
      return;
    }

    setPhase("finished");
    setTimeLeft(0);
  };

  const previousExercise = () => {
    if (currentIndex === 0) {
      return;
    }

    setCurrentIndex(
      (previousIndex) =>
        previousIndex - 1
    );

    setPhase("work");
    setTimeLeft(WORK_TIME);
    setIsPaused(false);
  };

  const restartWorkout = () => {
    setCurrentIndex(0);
    setPhase("work");
    setTimeLeft(WORK_TIME);
    setIsPaused(false);
    setStarted(true);
  };

  const goToExercise = (index: number) => {
    setCurrentIndex(index);
    setPhase("work");
    setTimeLeft(WORK_TIME);
    setIsPaused(false);
    setStarted(true);
  };

  /* =======================================================
     FINISHED
  ======================================================= */

  if (phase === "finished") {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex min-h-[80vh] max-w-3xl items-center justify-center">
          <div className="w-full rounded-[2rem] border border-slate-800 bg-slate-900 p-8 text-center sm:p-12">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-600/10 text-4xl text-blue-400">
              ✓
            </div>

            <p className="mt-8 text-xs font-black uppercase tracking-[0.25em] text-blue-500">
              Workout Complete
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl">
              {category}
            </h1>

            <p className="mx-auto mt-4 max-w-lg leading-7 text-slate-400">
              Nice work. You completed your{" "}
              {totalExercises}-exercise session.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-800 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Exercises
                </p>

                <p className="mt-2 text-2xl font-black">
                  {totalExercises}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-800 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Duration
                </p>

                <p className="mt-2 text-2xl font-black">
                  ~11 min
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={restartWorkout}
                className="flex-1 rounded-2xl bg-blue-600 px-6 py-4 font-black hover:bg-blue-500"
              >
                Do It Again
              </button>

              <Link
                to="/workout-library"
                className="flex-1 rounded-2xl border border-slate-700 px-6 py-4 font-black hover:bg-slate-800"
              >
                Back to Library
              </Link>
            </div>

          </div>
        </div>
      </main>
    );
  }

  /* =======================================================
     MAIN PLAYER
  ======================================================= */

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">

          <Link
            to="/workout-library"
            className="text-xl font-black"
          >
            Free
            <span className="text-blue-500">
              Lift
            </span>
          </Link>

          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Today's Workout
            </p>

            <p className="font-black">
              {category}
            </p>
          </div>

        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-8">

        {/* PROGRESS */}

        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">

            <span>
              Exercise {currentIndex + 1} of{" "}
              {totalExercises}
            </span>

            <span>
              {Math.round(progress)}%
            </span>

          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        {/* MAIN CARD */}

        <section className="mt-8 overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900">

          <div className="p-6 sm:p-10">

            {/* REST */}

            {phase === "rest" ? (

              <div className="py-10 text-center sm:py-16">

                <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-500">
                  Recover
                </p>

                <h1 className="mt-4 text-5xl font-black sm:text-6xl">
                  Rest
                </h1>

                <p className="mt-3 text-slate-500">
                  Get ready for the next exercise.
                </p>

                <div className="mx-auto mt-10 flex h-48 w-48 items-center justify-center rounded-full border-8 border-slate-800 sm:h-56 sm:w-56">

                  <div className="text-center">

                    <p className="text-5xl font-black tabular-nums sm:text-6xl">
                      {formatTime(timeLeft)}
                    </p>

                    <p className="mt-2 text-xs font-black uppercase tracking-widest text-slate-500">
                      Rest
                    </p>

                  </div>

                </div>

              </div>

            ) : (

              <>

                {/* =================================================
                    AUTOMATIC EXERCISE VIDEO
                ================================================= */}

                <div className="overflow-hidden rounded-3xl border border-slate-800 bg-black">

                  <ExerciseVideo
                    exerciseName={
                      currentExercise.name
                    }
                    localAnimation={
                      localAnimation
                    }
                  />

                </div>

                {/* TITLE */}

                <div className="mt-8 text-center">

                  <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-500">
                    {currentExercise.muscle}
                  </p>

                  <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black sm:text-5xl">
                    {currentExercise.name}
                  </h1>

                </div>

                {/* TECHNIQUE */}

                <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950">

                  <button
                    onClick={() =>
                      setShowInstructions(
                        (previous) =>
                          !previous
                      )
                    }
                    className="flex w-full items-center justify-between p-5 text-left"
                  >

                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                        Technique
                      </p>

                      <h2 className="mt-1 text-lg font-black">
                        How to perform
                      </h2>
                    </div>

                    <span className="text-xl text-slate-500">
                      {showInstructions
                        ? "−"
                        : "+"}
                    </span>

                  </button>

                  {showInstructions && (
                    <div className="border-t border-slate-800 px-5 pb-5 pt-4">

                      <ol className="space-y-4">

                        <li className="flex gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-xs font-black text-blue-400">
                            1
                          </span>

                          <p className="pt-1 text-sm leading-6 text-slate-400">
                            Start with a controlled
                            position and use a weight
                            you can handle safely.
                          </p>
                        </li>

                        <li className="flex gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-xs font-black text-blue-400">
                            2
                          </span>

                          <p className="pt-1 text-sm leading-6 text-slate-400">
                            Keep your movement
                            controlled and avoid
                            using momentum.
                          </p>
                        </li>

                        <li className="flex gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-xs font-black text-blue-400">
                            3
                          </span>

                          <p className="pt-1 text-sm leading-6 text-slate-400">
                            Maintain good posture and
                            move through a comfortable
                            range of motion.
                          </p>
                        </li>

                        <li className="flex gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-xs font-black text-blue-400">
                            4
                          </span>

                          <p className="pt-1 text-sm leading-6 text-slate-400">
                            Stop if the movement causes
                            sharp or unusual pain.
                          </p>
                        </li>

                      </ol>

                    </div>
                  )}

                </div>

                {/* TIMER */}

                <div className="mt-10 text-center">

                  <p className="text-xs font-black uppercase tracking-widest text-slate-500">
                    Work
                  </p>

                  <div className="mx-auto mt-4 flex h-44 w-44 items-center justify-center rounded-full border-8 border-slate-800 sm:h-52 sm:w-52">

                    <p className="text-5xl font-black tabular-nums sm:text-6xl">
                      {formatTime(timeLeft)}
                    </p>

                  </div>

                </div>

              </>

            )}

            {/* START */}

            {!started &&
              phase === "work" && (

                <div className="mt-10 text-center">

                  <button
                    onClick={startWorkout}
                    className="rounded-2xl bg-blue-600 px-10 py-4 text-lg font-black hover:bg-blue-500"
                  >
                    Start Workout
                  </button>

                </div>

              )}

            {/* CONTROLS */}

            {started && (

              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">

                <button
                  onClick={pauseWorkout}
                  className="rounded-2xl bg-blue-600 px-8 py-4 font-black hover:bg-blue-500"
                >
                  {isPaused
                    ? "Resume"
                    : "Pause"}
                </button>

                <button
                  onClick={skipPhase}
                  className="rounded-2xl border border-slate-700 px-8 py-4 font-black hover:bg-slate-800"
                >
                  {phase === "rest"
                    ? "Next Exercise"
                    : "Start Rest"}
                </button>

              </div>

            )}

          </div>

        </section>

        {/* NAVIGATION */}

        <div className="mt-5 grid grid-cols-2 gap-3">

          <button
            onClick={previousExercise}
            disabled={currentIndex === 0}
            className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4 text-sm font-black text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ← Previous
          </button>

          <button
            onClick={skipPhase}
            className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4 text-sm font-black text-slate-300 transition hover:bg-slate-800"
          >
            Skip →
          </button>

        </div>

        {/* SESSION */}

        <section className="mt-10">

          <div className="flex items-end justify-between">

            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                Up next
              </p>

              <h2 className="mt-2 text-2xl font-black">
                Your session
              </h2>
            </div>

            <span className="text-sm text-slate-600">
              {totalExercises} exercises
            </span>

          </div>

          <div className="mt-5 space-y-3">

            {workout.exercises.map(
              (exercise, index) => {

                const isCurrent =
                  index === currentIndex;

                const isComplete =
                  index < currentIndex;

                return (
                  <button
                    key={`${exercise.name}-${index}`}
                    onClick={() =>
                      goToExercise(index)
                    }
                    className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                      isCurrent
                        ? "border-blue-500/40 bg-blue-500/10"
                        : "border-slate-800 bg-slate-900 hover:border-slate-700"
                    }`}
                  >

                    <div className="flex min-w-0 items-center gap-4">

                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                          isComplete
                            ? "bg-blue-600 text-white"
                            : isCurrent
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-slate-800 text-slate-500"
                        }`}
                      >
                        {isComplete
                          ? "✓"
                          : index + 1}
                      </div>

                      <div className="min-w-0">

                        <p
                          className={`truncate font-bold ${
                            isCurrent
                              ? "text-white"
                              : "text-slate-400"
                          }`}
                        >
                          {exercise.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-600">
                          {WORK_TIME}s work ·{" "}
                          {REST_TIME}s rest
                        </p>

                      </div>

                    </div>

                    {isCurrent && (
                      <span className="ml-3 shrink-0 rounded-full bg-blue-600/10 px-3 py-1 text-[10px] font-black uppercase text-blue-400">
                        Now
                      </span>
                    )}

                  </button>
                );
              }
            )}

          </div>

        </section>

      </div>

    </main>
  );
}

export default WorkoutPlayer;