import type { ModalType } from "@/constants/types";
import { useAppContext } from "@/hooks/useAppContext";
import clsx from "clsx";
import { X } from "lucide-react";
import {
  type ReactNode,
  type FC,
  type MouseEvent,
  type PropsWithChildren,
} from "react";
import { motion, AnimatePresence, type HTMLMotionProps } from "framer-motion";

// ---------- Modal ----------
interface ModalProps {
  modalId: ModalType;
}

const ModalBase: FC<PropsWithChildren<ModalProps>> & {
  Trigger: typeof ModalTrigger;
  Content: typeof ModalContent;
} = ({ modalId, children }) => {
  const { appState, closeModal } = useAppContext();

  const isOpen = appState.modal === modalId;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50  bg-black/50 flex items-center justify-center"
          onClick={closeModal} // background click closes
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full flex items-center justify-center"
          >
            {children}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ---------- Trigger ----------
const ModalTrigger = ({
  modalId,
  children,
}: {
  modalId: ModalType;
  children: ReactNode;
}) => {
  const { openModal } = useAppContext();
  return (
    <div
      onClick={(e: MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        openModal(modalId);
      }}
    >
      {children}
    </div>
  );
};

// ---------- Content ----------
const ModalContent: FC<PropsWithChildren<HTMLMotionProps<"div">>> = ({
  className,
  children,
  ...props
}) => {
  const { closeModal } = useAppContext();

  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={clsx(
        `relative max-md:absolute bottom-0 left-0 right-0 w-3/5 h-3/5 max-md:w-full
         rounded-lg bg-white p-6 shadow-lg`,
        className
      )}
      {...props}
    >
      <button
        onClick={closeModal}
        className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
      >
        <X className="h-5 w-5" />
        <span className="sr-only">Close</span>
      </button>
      {children}
    </motion.div>
  );
};

// Attach compound parts
ModalBase.Trigger = ModalTrigger;
ModalBase.Content = ModalContent;

export default ModalBase;
