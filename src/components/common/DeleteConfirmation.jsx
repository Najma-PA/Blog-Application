
function DeleteConfirmation({
  isOpen,
  onCancel,
  onConfirm,
  loading = false,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="confirmation-modal">
        <div className="delete-icon">!</div>

        <h2>Delete Blog?</h2>

        <p>
          Are you sure you want to delete this blog?
          This action cannot be undone.
        </p>

        <div className="modal-actions">
          <button
            className="modal-cancel-btn"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            className="modal-delete-btn"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmation;
