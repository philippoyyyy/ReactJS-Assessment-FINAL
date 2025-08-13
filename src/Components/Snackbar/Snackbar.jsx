import React, { useEffect } from "react";
import "./Snackbar.scss";

function Snackbar({ isOpen, message, onClose, duration = 3000 }) {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      if (typeof onClose === "function") onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div className="snackbar snackbar-success" role="status" aria-live="polite">
      <span className="material-symbols-outlined snackbar-icon" aria-hidden>
        check
      </span>
      <span className="snackbar-text">{message}</span>
    </div>
  );
}

export default Snackbar;


