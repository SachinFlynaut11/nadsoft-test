import React from "react";
import { FaTrash } from "react-icons/fa";

interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
}

interface Props {
  students: Student[];
  deleteStudent: (id: number) => void;
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
  total: number;
  limit: number;
  setLimit: (limit: number) => void;
}

const StudentList = ({
  students,
  deleteStudent,
  page,
  setPage,
  totalPages,
  limit,
  setLimit,
}: Props) => {
  return (
    <div>
      {/* Table */}
      <table
        className="table table-bordered table-striped"
        style={{ fontSize: "14px", marginBottom: 0 }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f9f9f9", fontWeight: 600 }}>
            <th style={{ width: "80px" }}>Id</th>
            <th>Member Name</th>
            <th>member Email</th>
            <th style={{ width: "100px", textAlign: "left"  }}>Age</th>
            <th style={{ width: "100px", textAlign: "left" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {students && students.length > 0 ? (
            students.map((s) => (
              <tr key={s.id}>
                <td style={{ textAlign: "left" }}>{s.id}</td>
                <td style={{ textAlign: "left" }}>{s.name}</td>
                <td style={{ textAlign: "left" }}>{s.email}</td>
                <td style={{ textAlign: "left" }}>{s.age}</td>
                <td style={{ textAlign: "left" }}>
                  <button
                    onClick={() => deleteStudent(s.id)}
                    style={{
                      color: "#dc3545",
                      border: "none",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <FaTrash style={{ fontSize: "15px" }} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", color: "#999" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Footer: Show entries + Pagination */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 4px",
          fontSize: "13px",
          color: "#555",
          borderTop: "1px solid #dee2e6",
        }}
      >
        {/* Show X entries */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>Show</span>
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            style={{
              border: "1px solid #ccc",
              borderRadius: "3px",
              padding: "2px 4px",
              fontSize: "13px",
              width: "55px",
            }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>entries</span>
      
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", gap: "4px" }}>
          {/* First */}
          <button
            onClick={() => setPage(1)}
            disabled={page === 1}
            style={btnStyle(page === 1)}
          >
            First
          </button>

          {/* Previous */}
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            style={btnStyle(page === 1)}
          >
            Previous
          </button>

          {/* Current page */}
          <button style={activeBtnStyle}>{page}</button>

          {/* Next */}
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            style={btnStyle(page >= totalPages)}
          >
            Next
          </button>

          {/* Last */}
          <button
            onClick={() => setPage(totalPages)}
            disabled={page >= totalPages}
            style={btnStyle(page >= totalPages)}
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
};

const btnStyle = (disabled: boolean): React.CSSProperties => ({
  border: "1px solid #ccc",
  background: disabled ? "#f5f5f5" : "#fff",
  borderRadius: "3px",
  padding: "3px 10px",
  fontSize: "13px",
  cursor: disabled ? "not-allowed" : "pointer",
  color: disabled ? "#aaa" : "#333",
});

const activeBtnStyle: React.CSSProperties = {
  border: "1px solid #28a745",
  background: "#28a745",
  borderRadius: "3px",
  padding: "3px 10px",
  fontSize: "13px",
  color: "#fff",
  fontWeight: 600,
  cursor: "default",
  minWidth: "32px",
};

export default StudentList;