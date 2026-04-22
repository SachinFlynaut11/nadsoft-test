const db = require("../config/db");

// Create Student
exports.createStudent = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    const result = await db.query(
      "INSERT INTO students(name,email,age) VALUES($1,$2,$3) RETURNING *",
      [name, email, age]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Get Students with Pagination + Search
exports.getStudents = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search ? `%${req.query.search}%` : "%";

    const totalResult = await db.query(
      "SELECT COUNT(*) FROM students WHERE name ILIKE $1 OR email ILIKE $1",
      [search]
    );

    const result = await db.query(
      "SELECT * FROM students WHERE name ILIKE $1 OR email ILIKE $1 ORDER BY id DESC LIMIT $2 OFFSET $3",
      [search, limit, offset]
    );

    res.json({
      total: parseInt(totalResult.rows[0].count),
      page,
      limit,
      totalPages: Math.ceil(parseInt(totalResult.rows[0].count) / limit),
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Get single student
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await db.query(
      "SELECT * FROM students WHERE id=$1",
      [id]
    );

    const marks = await db.query(
      "SELECT * FROM marks WHERE student_id=$1",
      [id]
    );

    res.json({
      student: student.rows[0],
      marks: marks.rows,
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Update
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;

    const result = await db.query(
      "UPDATE students SET name=$1,email=$2,age=$3 WHERE id=$4 RETURNING *",
      [name, email, age, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Delete
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM students WHERE id=$1", [id]);

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};