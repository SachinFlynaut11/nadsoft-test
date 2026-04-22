import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
// @ts-ignore
import CloseIcon from "@mui/icons-material/Close";

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 480,
  backgroundColor: "#fff",
  borderRadius: "6px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
  outline: "none",
};

// Label with red asterisk for required fields
const FieldLabel = ({ text, required }: { text: string; required?: boolean }) => (
  <div style={{ marginBottom: "6px", fontWeight: 600, fontSize: "13px", color: "#222" }}>
    {text}
    {required && <span style={{ color: "#dc3545", marginLeft: "2px" }}>*</span>}
  </div>
);

const StudentForm = ({ open, setOpen, handleSubmit }: any) => {
  const [form, setForm] = useState({ name: "", email: "", age: "", parentId: "" });
  const [toast, setToast] = useState({ open: false, message: "", severity: "success" as "success" | "error" });
  const [errors, setErrors] = useState({ name: false, email: false, age: false });

  const validate = () => {
    const newErrors = {
      name: !form.name.trim(),
      email: !form.email.trim(),
      age: !form.age.toString().trim(),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const submit = async () => {
    if (!validate()) {
      setToast({ open: true, message: "Please fill all required fields.", severity: "error" });
      return;
    }
    try {
      await handleSubmit(form);
      setForm({ name: "", email: "", age: "", parentId: "" });
      setErrors({ name: false, email: false, age: false });
      setToast({ open: true, message: "Member created successfully!", severity: "success" });
    } catch {
      setToast({ open: true, message: "Something went wrong. Please try again.", severity: "error" });
    }
  };

  const handleClose = () => {
    setOpen(false);
    setForm({ name: "", email: "", age: "", parentId: "" });
    setErrors({ name: false, email: false, age: false });
  };

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 20px",
              borderBottom: "1px solid #eee",
            }}
          >
            <span style={{ fontWeight: 700, fontSize: "16px", color: "#222" }}>
              Add New Member
            </span>
            <IconButton size="small" onClick={handleClose} style={{ color: "#666" }}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </div>

          {/* Form Body */}
          <div style={{ padding: "20px 24px" }}>
            {/* Member Name */}
            <div style={{ marginBottom: "16px" }}>
              <FieldLabel text="Member Name" required />
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Member Name"
                value={form.name}
                error={errors.name}
                helperText={errors.name ? "Name is required" : ""}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                variant="outlined"
              />
            </div>

            {/* Member Email */}
            <div style={{ marginBottom: "16px" }}>
              <FieldLabel text="Member Email" required />
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Member Email"
                value={form.email}
                error={errors.email}
                helperText={errors.email ? "Email is required" : ""}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                variant="outlined"
              />
            </div>

            {/* Member Age */}
            <div style={{ marginBottom: "16px" }}>
              <FieldLabel text="Member Age" required />
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Age"
                value={form.age}
                error={errors.age}
                helperText={errors.age ? "Age is required" : ""}
                onChange={(e) => {
                  const onlyDigits = e.target.value.replace(/\D/g, "");
                  setForm({ ...form, age: onlyDigits });
                }}
                variant="outlined"
                slotProps={{ htmlInput: { inputMode: "numeric" } }}
              />
              
            </div>

            {/* Member Parent Id */}
            <div style={{ marginBottom: "8px" }}>
              <FieldLabel text="Member Parent Id" />
              <TextField
                fullWidth
                size="small"
                placeholder="Enter Parent Id"
                value={form.parentId}
                onChange={(e) => setForm({ ...form, parentId: e.target.value })}
                variant="outlined"
              />
            </div>
          </div>

          {/* Footer with Submit */}
          <div
            style={{
              padding: "10px 10px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <button
              onClick={submit}
              style={{
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                padding: "8px 40px",
                fontSize: "14px",
                fontWeight: 500,
                cursor: "pointer",
                letterSpacing: "0.3px",
              }}
            >
              Submit
            </button>
          </div>
        </Box>
      </Modal>

      {/* Toast Notification */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToast({ ...toast, open: false })}
          severity={toast.severity}
          variant="filled"
          sx={{ minWidth: "260px", fontSize: "13px" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default StudentForm;