import { useEffect } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";

const DeleteConfirmationDialog = ({
  title,
  description,
  confirmLabel,
  isDeleting,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isDeleting) {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDeleting, onCancel]);

  return (
    <div
      className="delete-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onCancel();
        }
      }}
    >
      <div
        className="delete-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        aria-busy={isDeleting}
      >
        <div className="delete-dialog-icon">
          <AlertTriangle size={24} aria-hidden="true" />
        </div>
        <h3 id="delete-dialog-title">{title}</h3>
        <p id="delete-dialog-description">{description}</p>
        <div className="delete-dialog-actions">
          <button
            type="button"
            className="delete-dialog-cancel"
            onClick={onCancel}
            disabled={isDeleting}
            autoFocus
          >
            Cancel
          </button>
          <button
            type="button"
            className="delete-dialog-confirm"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            <Trash2 size={16} aria-hidden="true" />
            {isDeleting ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationDialog;
