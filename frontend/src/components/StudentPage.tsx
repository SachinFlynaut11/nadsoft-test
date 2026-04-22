import React, { useEffect, useState } from "react";

// Custom debounce hook — delays value update until user stops typing
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}
import StudentList from "./StudentList";
import StudentForm from "./StudentFormModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import {
  getStudents,
  createStudent,
  deleteStudent,
} from "../services/studentService";

const StudentPage = () => {
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [inputValue, setInputValue] = useState(""); // instant — drives the input box
  const search = useDebounce(inputValue, 500);      // debounced — drives the API call
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchStudents = async () => {
    try {
      const res = await getStudents(page, search, limit);
      setStudents(res.data.data);
      setTotalPages(res.data.totalPages || 1);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error("Failed to fetch students", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, search, limit]);

  // Reset to page 1 whenever the debounced search value changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // Reset to page 1 when limit changes
  const handleLimitChange = (val: number) => {
    setLimit(val);
    setPage(1);
  };

  const handleSubmit = async (data: any) => {
    await createStudent(data);
    setOpen(false);
    fetchStudents();
  };

  const handleDelete = (id: number) => {
    setDeleteTargetId(id);
  };

  const handleConfirmDelete = async () => {
    if (deleteTargetId !== null) {
      await deleteStudent(deleteTargetId);
      setDeleteTargetId(null);
      fetchStudents();
    }
  };

  return (
    <div style={{ padding: "20px 24px", backgroundColor: "#f0f0f0", minHeight: "100vh" }}>
      {/* Page Title */}
      <h5 style={{ fontWeight: 600, marginBottom: "16px", color: "#333" }}>
        All Members
      </h5>

      {/* White Card */}
      <div
        style={{
          background: "#fff",
          padding: "16px 20px",
          borderRadius: "4px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }}
      >
        {/* Top row: Search left | Button right */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <input
            style={{
              width: "220px",
              fontSize: "13px",
              border: "1px solid #ccc",
              borderRadius: "3px",
              padding: "5px 10px",
              outline: "none",
            }}
            placeholder="QA"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <button
            onClick={() => setOpen(true)}
            style={{
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "3px",
              padding: "7px 40px",
              fontSize: "13px",
              cursor: "pointer",
              fontWeight: 500,
              letterSpacing: "0.2px",
            }}
          >
            Add New Member
          </button>
        </div>

        {/* Table + Pagination */}
        <StudentList
          students={students}
          deleteStudent={handleDelete}
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          total={total}
          limit={limit}
          setLimit={handleLimitChange}
        />
      </div>

      {/* Add Member Modal */}
      <StudentForm
        open={open}
        setOpen={setOpen}
        handleSubmit={handleSubmit}
      />

      {/* Delete Confirm Modal */}
      <DeleteConfirmModal
        open={deleteTargetId !== null}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default StudentPage;