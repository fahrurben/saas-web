import { createContext, useContext, useState, type ReactNode } from "react";

interface LoadingContextType {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
}

export const LoadingContext = createContext<LoadingContextType | undefined>({
  isLoading: false,
  setIsLoading: () => {},
});

export const LoadingContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isLoading, _setIsLoading] = useState(false);

  const setIsLoading = (isLoading: boolean) => {
    _setIsLoading(isLoading);
  };

  return (
    <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
}
