import React, { createContext, useState } from "react";

export interface BottomSheetContextType {
  isVisible: boolean;
  show: () => void;
  hide: () => void;
}

export const BottomSheetContext = createContext<
  BottomSheetContextType | undefined
>(undefined);

export const BottomSheetProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const value = {
    isVisible,
    show: () => setIsVisible(true),
    hide: () => setIsVisible(false),
  };

  return (
    <BottomSheetContext.Provider value={value}>
      {children}
    </BottomSheetContext.Provider>
  );
};
