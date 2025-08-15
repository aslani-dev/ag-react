import { useState, type FC, type PropsWithChildren } from "react";
import { AppContext } from "./AppContext";
import type { AppState, ModalType } from "@/constants/types";

export const AppProvider: FC<PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AppState>({ modal: null });

  const closeModal = () => {
    setState((prev) => ({ ...prev, modal: null }));
  };

  const openModal = (modalId: ModalType) => {
    setState((prev) => ({ ...prev, modal: modalId }));
  };

  const setAppState = (value: AppState) => {
    setState(value);
  };

  return (
    <AppContext.Provider
      value={{ appState: state, closeModal, setAppState, openModal }}
    >
      {children}
    </AppContext.Provider>
  );
};
