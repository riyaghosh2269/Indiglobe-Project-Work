import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type AppContextType = {
  hasStartedDay: boolean;

  selfie: File | null;
  odometerImage: File | null;

  completedStep: number;

  startDay: () => void;

  saveSelfie: (file: File) => void;
  saveOdometerImage: (file: File) => void;

  completeStep: (step: number) => void;
};

type AppProviderProps = {
  children: ReactNode;
};

const AppContext = createContext<
  AppContextType | undefined
>(undefined);

export const AppProvider = ({
  children,
}: AppProviderProps) => {
  const [hasStartedDay, setHasStartedDay] =
    useState(false);

  const [selfie, setSelfie] =
    useState<File | null>(null);

  const [odometerImage, setOdometerImage] =
    useState<File | null>(null);

  const [completedStep, setCompletedStep] =
    useState<number>(0);

  const startDay = () => {
    setHasStartedDay(true);
  };

  const saveSelfie = (file: File) => {
    setSelfie(file);
  };

  const saveOdometerImage = (file: File) => {
    setOdometerImage(file);
  };

  const completeStep = (step: number) => {
    setCompletedStep(step);
  };

  return (
    <AppContext.Provider
      value={{
        hasStartedDay,
        selfie,
        odometerImage,
        completedStep,

        startDay,
        saveSelfie,
        saveOdometerImage,
        completeStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used inside AppProvider"
    );
  }

  return context;
};