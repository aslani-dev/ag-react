import type { AppState, ModalType } from "@/constants/types";
import { createContext } from "react";

interface AppContextType {
  appState: AppState;
  closeModal: () => void;
  setAppState: (value: AppState) => void;
  openModal: (modalId: ModalType) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
