// PopupProvider.tsx
import { Modal } from "@mui/material";
import React, { createContext, useContext, useState } from "react";

const PopupContext = createContext<{
  setComponent: (content: React.ReactNode) => void;
  setIsOpen: (isOpen: boolean) => void;
} | null>(null);

export const PopupProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState<React.ReactNode>(null);

  const setComponent = (content: React.ReactNode) => setContent(content);
  const setIsOpen = (isOpen: boolean) => setOpen(isOpen);

  return (
    <PopupContext.Provider value={{ setComponent, setIsOpen }}>
      {children}

      <Modal
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        open={open}
        onClose={() => setIsOpen(false)}
      >
        <>{content}</>
      </Modal>
    </PopupContext.Provider>
  );
};

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error("usePopup must be used inside PopupProvider");
  }
  return context;
};
