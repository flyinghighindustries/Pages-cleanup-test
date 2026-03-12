import React from "react";
import RichTextContent from "./RichTextContent";
import type { RichTextV2 } from "../types/yext";

interface ModalProps {
  show: boolean;
  onClose: () => void;
  c_privacyPolicy?: RichTextV2;
}

const Modal = ({ show, onClose, c_privacyPolicy }: ModalProps) => {
  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex w-full items-center justify-center overflow-hidden bg-black bg-opacity-50">
      <div className="h-4/5 w-full max-w-screen-lg overflow-y-auto bg-white p-6" role="dialog" aria-modal="true">
        <div className="relative flex flex-col justify-between px-6 py-6 text-dark">
          <RichTextContent content={c_privacyPolicy} />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-0 right-0 text-4xl text-black"
            aria-label="Sulge privaatsusteade"
          >
            &times;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
