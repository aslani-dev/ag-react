export type ModalType = "delete-ticket" | "create-ticket" | "edit-ticket";

export interface AppState {
  modal: ModalType | null;
}
