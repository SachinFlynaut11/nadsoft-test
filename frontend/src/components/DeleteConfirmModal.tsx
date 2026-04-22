import React from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { PiWarningCircleThin } from "react-icons/pi";

interface DeleteConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  backgroundColor: "#fff",
  borderRadius: "8px",
  boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
  outline: "none",
};

const DeleteConfirmModal = ({ open, onClose, onConfirm }: DeleteConfirmModalProps) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
       

        {/* Body */}
        <div
          style={{
            padding: "24px 20px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "12px",
          }}
        >
          {/* <WarningAmberRoundedIcon style={{ fontSize: 48, color: "#f5a623" }} />
           */}
           <PiWarningCircleThin style={{ fontSize: 60, color: "#f5a623" }} />
          <p style={{ fontWeight: 700, fontSize: "18px", color: "#222", margin: 0 }}>
            Are you sure?
          </p>
          <p style={{ fontSize: "15px", color: "#666", margin: 0, lineHeight: "1.5" }}>
            If you delete this Member then this action cannot be undone.
          </p>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            padding: "0 20px 20px",
          }}
        >
           <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            style={{
              backgroundColor: "rgba(62, 51, 221, 1)",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "7px 28px",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Yes, delete it!
          </button>
          <button
            onClick={onClose}
            style={{
              backgroundColor: "#e61414ff",
              color: "#fff",
              borderRadius: "4px",
              padding: "7px 28px",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
         
        </div>
      </Box>
    </Modal>
  );
};

export default DeleteConfirmModal;
