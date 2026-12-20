import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import Button from "../Button/Button.jsx";

function Model({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border shadow-2xl outline-none"
        style={{
          background: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="flex shrink-0 items-center justify-between border-b px-5 py-4"
          style={{ borderColor: "var(--border)" }}
        >
          <h2
            id={titleId}
            className="text-lg font-semibold"
            style={{ color: "var(--text-main)" }}
          >
            {title}
          </h2>

          <Button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            variant="ghost"
            className="h-9 w-9 rounded-lg"
          >
            ✕
          </Button>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default Model;