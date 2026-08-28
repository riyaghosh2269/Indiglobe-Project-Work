import HomePage from "./components/HomePage";

import SelfiePage from "./pages/SelfiePage";
import OdometerPage from "./pages/OdometerPage";
import DayStartedPage from "./pages/DayStartedPage";

import { useAppContext } from "./context/AppContext";

const App = () => {
  const {
    hasStartedDay,
    completedStep,
  } = useAppContext();

  // Home Page
  if (!hasStartedDay) {
    return <HomePage />;
  }

  // Step 1 - Selfie
  if (completedStep === 0) {
    return <SelfiePage />;
  }

  // Step 2 - Odometer
  if (completedStep === 1) {
    return <OdometerPage />;
  }

  // Step 3 - Day Started
  return <DayStartedPage />;
};

export default App;