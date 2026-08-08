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

type PlanGoal = {
  id: string;
  name: string;
  emoji: string;
  description: string;
};

const planGoals: PlanGoal[] = [
  {
    id: "muscle-building",
    name: "Muscle Building",
    emoji: "💪",
    description:
      "Build muscle with progressive strength-focused workouts.",
  },
  {
    id: "muscle-building-plus",
    name: "Muscle Building +",
    emoji: "🚀",
    description:
      "Extra volume and balanced training for faster progression.",
  },
  {
    id: "health-wellness",
    name: "Health & Wellness",
    emoji: "❤️",
    description:
      "A balanced mix of strength, cardio, mobility and recovery.",
  },
  {
    id: "weight-loss",
    name: "Weight Loss",
    emoji: "🔥",
    description:
      "Combine strength training with cardio and higher activity.",
  },
  {
    id: "custom",
    name: "Custom Plan",
    emoji: "⚙️",
    description:
      "Build a flexible plan around your own priorities.",
  },
  {
    id: "six-pack",
    name: "6-Pack",
    emoji: "🧱",
    description:
      "Give extra attention to your core while training the whole body.",
  },
  {
    id: "flexibility",
    name: "Flexibility",
    emoji: "🧘",
    description:
      "Improve mobility and flexibility with dedicated stretching.",
  },
];

const durations = [4, 8, 12, 16, 24];

const exerciseLibrary: Record<string, Exercise[]> = {
  Chest: [
    {
      name: "Dumbbell Bench Press",
      muscle: "Chest",
      sets: 3,
      reps: "8–12",
      rest: 90,
      type: "strength",
    },
    {
      name: "Dumbbell Floor Press",
      muscle: "Chest",
      sets: 3,
      reps: "10–12",
      rest: 75,
      type: "strength",
    },
    {
      name: "Dumbbell Fly",
      muscle: "Chest",
      sets: 3,
      reps: "10–15",
      rest: 60,
      type: "strength",
    },
  ],

  Back: [
    {
      name: "Dumbbell Bent-Over Row",
      muscle: "Back",
      sets: 3,
      reps: "8–12",
      rest: 90,
      type: "strength",
    },
    {
      name: "One-Arm Dumbbell Row",
      muscle: "Back",
      sets: 3,
      reps: "10–12",
      rest: 75,
      type: "strength",
    },
    {
      name: "Dumbbell Reverse Fly",
      muscle: "Back",
      sets: 3,
      reps: "12–15",
      rest: 60,
      type: "strength",
    },
  ],

  Shoulders: [
    {
      name: "Dumbbell Shoulder Press",
      muscle: "Shoulders",
      sets: 3,
      reps: "8–12",
      rest: 90,
      type: "strength",
    },
    {
      name: "Dumbbell Lateral Raise",
      muscle: "Shoulders",
      sets: 3,
      reps: "12–15",
      rest: 60,
      type: "strength",
    },
    {
      name: "Dumbbell Rear Delt Fly",
      muscle: "Shoulders",
      sets: 3,
      reps: "12–15",
      rest: 60,
      type: "strength",
    },
  ],

  Biceps: [
    {
      name: "Dumbbell Bicep Curl",
      muscle: "Biceps",
      sets: 3,
      reps: "10–12",
      rest: 60,
      type: "strength",
    },
    {
      name: "Hammer Curl",
      muscle: "Biceps",
      sets: 3,
      reps: "10–12",
      rest: 60,
      type: "strength",
    },
    {
      name: "Concentration Curl",
      muscle: "Biceps",
      sets: 3,
      reps: "10–12",
      rest: 60,
      type: "strength",
    },
  ],

  Triceps: [
    {
      name: "Dumbbell Overhead Tricep Extension",
      muscle: "Triceps",
      sets: 3,
      reps: "10–15",
      rest: 60,
      type: "strength",
    },
    {
      name: "Dumbbell Tricep Kickback",
      muscle: "Triceps",
      sets: 3,
      reps: "10–15",
      rest: 60,
      type: "strength",
    },
    {
      name: "Dumbbell Floor Skull Crusher",
      muscle: "Triceps",
      sets: 3,
      reps: "10–12",
      rest: 75,
      type: "strength",
    },
  ],

  Forearms: [
    {
      name: "Dumbbell Wrist Curl",
      muscle: "Forearms",
      sets: 3,
      reps: "15–20",
      rest: 45,
      type: "strength",
    },
    {
      name: "Dumbbell Reverse Wrist Curl",
      muscle: "Forearms",
      sets: 3,
      reps: "15–20",
      rest: 45,
      type: "strength",
    },
    {
      name: "Dumbbell Farmer Hold",
      muscle: "Forearms",
      sets: 3,
      reps: "30–45 sec",
      rest: 60,
      type: "strength",
    },
  ],

  Abs: [
    {
      name: "Dumbbell Russian Twist",
      muscle: "Abs",
      sets: 3,
      reps: "16–20",
      rest: 45,
      type: "strength",
    },
    {
      name: "Dumbbell Sit-Up",
      muscle: "Abs",
      sets: 3,
      reps: "10–15",
      rest: 45,
      type: "strength",
    },
    {
      name: "Dumbbell Dead Bug",
      muscle: "Abs",
      sets: 3,
      reps: "10–12",
      rest: 45,
      type: "strength",
    },
  ],

  Legs: [
    {
      name: "Dumbbell Goblet Squat",
      muscle: "Legs",
      sets: 3,
      reps: "10–15",
      rest: 90,
      type: "strength",
    },
    {
      name: "Dumbbell Romanian Deadlift",
      muscle: "Legs",
      sets: 3,
      reps: "8–12",
      rest: 90,
      type: "strength",
    },
    {
      name: "Dumbbell Reverse Lunge",
      muscle: "Legs",
      sets: 3,
      reps: "10–12",
      rest: 75,
      type: "strength",
    },
  ],

  "Total Body": [
    {
      name: "Dumbbell Thruster",
      muscle: "Full Body",
      sets: 3,
      reps: "10–12",
      rest: 90,
      type: "strength",
    },
    {
      name: "Dumbbell Clean to Press",
      muscle: "Full Body",
      sets: 3,
      reps: "8–10",
      rest: 90,
      type: "strength",
    },
    {
      name: "Dumbbell Squat to Row",
      muscle: "Full Body",
      sets: 3,
      reps: "10–12",
      rest: 75,
      type: "strength",
    },
  ],

  Cardio: [
    {
      name: "Dumbbell March",
      muscle: "Cardio",
      sets: 3,
      reps: "60 sec",
      rest: 30,
      type: "cardio",
    },
    {
      name: "Dumbbell Step-Up",
      muscle: "Cardio",
      sets: 3,
      reps: "45 sec",
      rest: 30,
      type: "cardio",
    },
    {
      name: "Dumbbell Farmer Walk",
      muscle: "Cardio",
      sets: 3,
      reps: "60 sec",
      rest: 30,
      type: "cardio",
    },
  ],

  HIIT: [
    {
      name: "Dumbbell Squat to Press",
      muscle: "Full Body",
      sets: 4,
      reps: "30 sec",
      rest: 30,
      type: "hiit",
    },
    {
      name: "Dumbbell High Pull",
      muscle: "Full Body",
      sets: 4,
      reps: "30 sec",
      rest: 30,
      type: "hiit",
    },
    {
      name: "Mountain Climbers",
      muscle: "Full Body",
      sets: 4,
      reps: "30 sec",
      rest: 30,
      type: "hiit",
    },
  ],

  Planks: [
    {
      name: "Dumbbell Plank Drag",
      muscle: "Core",
      sets: 3,
      reps: "8–12 / side",
      rest: 45,
      type: "strength",
    },
    {
      name: "Weighted Plank",
      muscle: "Core",
      sets: 3,
      reps: "30–45 sec",
      rest: 45,
      type: "strength",
    },
    {
      name: "Plank Shoulder Tap",
      muscle: "Core",
      sets: 3,
      reps: "10–15 / side",
      rest: 45,
      type: "strength",
    },
  ],

  "Upper Body Stretch": [
    {
      name: "Chest Opener Stretch",
      muscle: "Upper Body",
      sets: 2,
      reps: "30 sec",
      rest: 20,
      type: "stretch",
    },
    {
      name: "Shoulder Cross-Body Stretch",
      muscle: "Upper Body",
      sets: 2,
      reps: "30 sec / side",
      rest: 20,
      type: "stretch",
    },
    {
      name: "Upper Back Stretch",
      muscle: "Upper Body",
      sets: 2,
      reps: "30 sec",
      rest: 20,
      type: "stretch",
    },
  ],

  "Lower Body Stretch": [
    {
      name: "Standing Quad Stretch",
      muscle: "Lower Body",
      sets: 2,
      reps: "30 sec / side",
      rest: 20,
      type: "stretch",
    },
    {
      name: "Hamstring Stretch",
      muscle: "Lower Body",
      sets: 2,
      reps: "30 sec / side",
      rest: 20,
      type: "stretch",
    },
    {
      name: "Hip Flexor Stretch",
      muscle: "Lower Body",
      sets: 2,
      reps: "30 sec / side",
      rest: 20,
      type: "stretch",
    },
  ],
};

const fallbackPriorities = [
  "Chest",
  "Back",
  "Shoulders",
  "Biceps",
  "Triceps",
  "Abs",
  "Legs",
];

type SavedProfile = {
  priorities?: string[];
  daysPerWeek?: number;
  equipment?: string;
};

function readSavedProfile(): SavedProfile {
  try {
    const savedProfile =
      localStorage.getItem("freelift-profile");

    if (!savedProfile) {
      return {};
    }

    const profile = JSON.parse(savedProfile);

    return profile && typeof profile === "object"
      ? profile
      : {};
  } catch {
    return {};
  }
}

function readSavedWeek(): number {
  try {
    const savedWeek = localStorage.getItem(
      "freelift-current-week"
    );

    if (!savedWeek) {
      return 1;
    }

    const parsedWeek = Number(savedWeek);

    return parsedWeek >= 1 ? parsedWeek : 1;
  } catch {
    return 1;
  }
}

function WorkoutPlan() {
  const [initialProfile] =
    useState<SavedProfile>(readSavedProfile);

  const [selectedGoal, setSelectedGoal] =
    useState("muscle-building");

  const [selectedWeeks, setSelectedWeeks] =
    useState(12);

  const daysPerWeek =
    initialProfile.daysPerWeek &&
    initialProfile.daysPerWeek > 0
      ? initialProfile.daysPerWeek
      : 4;

  const priorities =
    initialProfile.priorities &&
    initialProfile.priorities.length > 0
      ? initialProfile.priorities.slice(0, 7)
      : fallbackPriorities;

  const equipment =
    initialProfile.equipment || "Dumbbells";

  const [currentWeek, setCurrentWeek] =
    useState(readSavedWeek);

  const selectedGoalInfo =
    planGoals.find(
      (goal) => goal.id === selectedGoal
    ) ?? planGoals[0];

  const priorityExercises = useMemo(() => {
    const result: Exercise[] = [];

    priorities.forEach((muscle) => {
      const exercises = exerciseLibrary[muscle];

      if (exercises && exercises.length > 0) {
        result.push(exercises[0]);
      }
    });

    return result;
  }, [priorities]);

  const goalExtras = useMemo(() => {
    if (selectedGoal === "weight-loss") {
      return [
        ...(exerciseLibrary.Cardio ?? []),
        ...(exerciseLibrary.HIIT ?? []),
      ];
    }

    if (selectedGoal === "six-pack") {
      return [
        ...(exerciseLibrary.Abs ?? []),
        ...(exerciseLibrary.Planks ?? []),
      ];
    }

    if (selectedGoal === "flexibility") {
      return [
        ...(exerciseLibrary["Upper Body Stretch"] ?? []),
        ...(exerciseLibrary["Lower Body Stretch"] ?? []),
      ];
    }

    if (selectedGoal === "health-wellness") {
      return [
        ...(exerciseLibrary.Cardio ?? []),
        ...(exerciseLibrary["Upper Body Stretch"] ?? []),
      ];
    }

    if (selectedGoal === "muscle-building-plus") {
      return [
        ...(exerciseLibrary.Chest ?? []),
        ...(exerciseLibrary.Back ?? []),
      ];
    }

    return [];
  }, [selectedGoal]);

  const workoutExercises = useMemo(() => {
    const combined = [
      ...priorityExercises,
      ...goalExtras,
    ];

    const uniqueExercises =
      combined.filter(
        (exercise, index, array) =>
          array.findIndex(
            (item) =>
              item.name === exercise.name
          ) === index
      );

    return uniqueExercises.slice(0, 8);
  }, [priorityExercises, goalExtras]);

  const weeklyDays = useMemo(() => {
    const days: {
      day: number;
      title: string;
      exercise: Exercise;
    }[] = [];

    for (
      let day = 1;
      day <= daysPerWeek;
      day++
    ) {
      const start =
        (day - 1) %
        Math.max(
          workoutExercises.length,
          1
        );

      const exercise =
        workoutExercises[start] ??
        exerciseLibrary["Total Body"][0];

      days.push({
        day,
        title:
          day === 1
            ? "Priority Focus"
            : day === daysPerWeek
            ? "Full Body & Recovery"
            : "Training Session",
        exercise,
      });
    }

    return days;
  }, [daysPerWeek, workoutExercises]);

  const savePlan = () => {
    const plan = {
      goal: selectedGoalInfo,
      weeks: selectedWeeks,
      currentWeek,
      daysPerWeek,
      priorities,
      equipment,
      exercises: workoutExercises,
      weeklyDays,
    };

    localStorage.setItem(
      "freelift-plan",
      JSON.stringify(plan)
    );

    localStorage.setItem(
      "freelift-current-workout",
      JSON.stringify(
        workoutExercises
      )
    );

    localStorage.setItem(
      "freelift-plan-goal",
      selectedGoal
    );

    localStorage.setItem(
      "freelift-plan-weeks",
      String(selectedWeeks)
    );
  };

  const startWorkout = () => {
    savePlan();
  };

  const advanceWeek = () => {
    if (currentWeek < selectedWeeks) {
      const nextWeek = currentWeek + 1;

      setCurrentWeek(nextWeek);

      localStorage.setItem(
        "freelift-current-week",
        String(nextWeek)
      );
    }
  };

  const progressPercentage =
    (currentWeek / selectedWeeks) * 100;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-500">
            FreeLift Plans
          </p>

          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            Build your perfect plan.
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-slate-400">
            Choose what you want to achieve,
            how long you want to work toward it,
            and let FreeLift build the training
            around your priorities.
          </p>
        </div>

        {/* GOALS */}

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Step 1
          </p>

          <h2 className="mt-2 text-2xl font-black">
            What are you training for?
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {planGoals.map((goal) => (
              <button
                key={goal.id}
                onClick={() =>
                  setSelectedGoal(goal.id)
                }
                className={`rounded-3xl border p-6 text-left transition ${
                  selectedGoal === goal.id
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-800 bg-slate-900 hover:border-slate-600"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-4xl">
                    {goal.emoji}
                  </span>

                  {selectedGoal === goal.id && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm font-black">
                      ✓
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-black">
                  {goal.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {goal.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* DURATION */}

        <section className="mt-12">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Step 2
          </p>

          <h2 className="mt-2 text-2xl font-black">
            How long do you want to work toward it?
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {durations.map((weeks) => (
              <button
                key={weeks}
                onClick={() =>
                  setSelectedWeeks(weeks)
                }
                className={`rounded-2xl border p-5 transition ${
                  selectedWeeks === weeks
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-800 bg-slate-900 hover:border-slate-600"
                }`}
              >
                <div className="text-3xl font-black">
                  {weeks}
                </div>

                <div className="mt-1 text-sm font-semibold text-slate-500">
                  weeks
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* CURRENT PLAN */}

        <section className="mt-12">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-7">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm font-bold text-blue-400">
                    {selectedGoalInfo.emoji}{" "}
                    {selectedGoalInfo.name}
                  </span>

                  <span className="rounded-full bg-slate-800 px-4 py-2 text-sm font-bold text-slate-300">
                    📅 {selectedWeeks} weeks
                  </span>
                </div>

                <h2 className="mt-5 text-3xl font-black">
                  Your {selectedWeeks}-Week Plan
                </h2>

                <p className="mt-2 text-slate-400">
                  {daysPerWeek} training days per week ·{" "}
                  {equipment}
                </p>
              </div>

              <Link
                to="/workout"
                onClick={startWorkout}
                className="rounded-xl bg-blue-600 px-7 py-4 text-center font-bold hover:bg-blue-500"
              >
                Start Workout →
              </Link>
            </div>
          </div>
        </section>

        {/* PRIORITIES */}

        <section className="mt-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                  Your priorities
                </p>

                <h2 className="mt-2 text-2xl font-black">
                  Training emphasis
                </h2>
              </div>

              <Link
                to="/onboarding"
                className="text-sm font-bold text-blue-400 hover:text-blue-300"
              >
                Change priorities
              </Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {priorities
                .slice(0, 7)
                .map((priority, index) => (
                  <div
                    key={priority}
                    className={`flex items-center gap-4 rounded-2xl border p-4 ${
                      index === 0
                        ? "border-blue-500/40 bg-blue-500/10"
                        : "border-slate-800 bg-slate-950"
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-black">
                      {index + 1}
                    </div>

                    <div>
                      <p className="font-bold">
                        {priority}
                      </p>

                      <p className="text-xs text-slate-500">
                        Priority {index + 1}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* WEEK PROGRESS */}

        <section className="mt-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                  Your journey
                </p>

                <h2 className="mt-2 text-2xl font-black">
                  Week {currentWeek} of {selectedWeeks}
                </h2>
              </div>

              <p className="text-sm font-bold text-blue-400">
                {Math.round(
                  progressPercentage
                )}
                % complete
              </p>
            </div>

            <div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{
                  width: `${Math.min(
                    progressPercentage,
                    100
                  )}%`,
                }}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {Array.from(
                {
                  length: selectedWeeks,
                },
                (_, index) => index + 1
              ).map((week) => (
                <div
                  key={week}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${
                    week <= currentWeek
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {week}
                </div>
              ))}
            </div>

            <button
              onClick={advanceWeek}
              disabled={
                currentWeek >= selectedWeeks
              }
              className="mt-7 rounded-xl border border-slate-700 px-6 py-3 text-sm font-bold text-slate-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentWeek >= selectedWeeks
                ? "Plan Completed 🎉"
                : "Complete Week →"}
            </button>
          </div>
        </section>

        {/* WEEKLY SCHEDULE */}

        <section className="mt-8">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Week {currentWeek}
          </p>

          <h2 className="mt-2 text-2xl font-black">
            This week's training
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {weeklyDays.map((day) => (
              <div
                key={day.day}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-bold text-blue-400">
                      DAY {day.day}
                    </p>

                    <h3 className="mt-2 text-xl font-black">
                      {day.title}
                    </h3>
                  </div>

                  <span className="text-3xl">
                    {day.day === daysPerWeek
                      ? "🧘"
                      : "🏋️"}
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-slate-950 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Main exercise
                  </p>

                  <p className="mt-2 font-bold">
                    {day.exercise.name}
                  </p>

                  <div className="mt-3 flex gap-4 text-xs text-slate-500">
                    <span>
                      {day.exercise.sets} sets
                    </span>

                    <span>
                      {day.exercise.reps} reps
                    </span>

                    <span>
                      {day.exercise.muscle}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXERCISES */}

        <section className="mt-8 pb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Workout Library
          </p>

          <h2 className="mt-2 text-2xl font-black">
            Exercises in your plan
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workoutExercises.map((exercise) => (
              <div
                key={exercise.name}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
              >
                <div className="flex h-20 items-center justify-center rounded-xl bg-slate-800 text-4xl">
                  🏋️
                </div>

                <h3 className="mt-4 font-black">
                  {exercise.name}
                </h3>

                <p className="mt-1 text-sm text-blue-400">
                  {exercise.muscle}
                </p>

                <div className="mt-4 flex justify-between text-xs text-slate-500">
                  <span>
                    {exercise.sets} sets
                  </span>

                  <span>
                    {exercise.reps}
                  </span>

                  <span>
                    {exercise.rest}s rest
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

export default WorkoutPlan;