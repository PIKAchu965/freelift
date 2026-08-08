import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Onboarding from "./pages/Onboarding";
import WorkoutPlan from "./pages/WorkoutPlan";
import WorkoutPlayer from "./pages/WorkoutPlayer";
import WorkoutLibrary from "./pages/WorkoutLibrary";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/onboarding"
          element={<Onboarding />}
        />

        <Route
          path="/workout-plan"
          element={<WorkoutPlan />}
        />

        <Route
          path="/workout"
          element={<WorkoutPlayer />}
        />

        <Route
          path="/workouts"
          element={<WorkoutLibrary />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;