import { useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Icon } from "./Icon";
import "./modal.scss";

type ModalProps = {
  title: string;
  children: ReactNode;
  onClose: () => void;
  returnFocus?: HTMLElement | null;
};

export function Modal({ title, children, onClose, returnFocus }: ModalProps) {
  const [previousFocus] = useState(() =>
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null,
  );

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay">
          <Dialog.Content
            className="modal"
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              // Окно открывается из разных иконок и меню, без единственного Dialog.Trigger.
              const target = returnFocus ?? previousFocus;
              if (target?.isConnected) {
                event.preventDefault();
                target.focus();
              }
            }}
          >
            <div className="modal-header">
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Close asChild>
                <button
                  className="icon-button"
                  type="button"
                  aria-label="Закрыть окно"
                >
                  <Icon name="close" />
                </button>
              </Dialog.Close>
            </div>
            <div className="modal-body">{children}</div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
