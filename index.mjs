import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pg from "pg";

const pool = new pg.Pool({
  host: "localhost",
  port: 5433,
  user: "postgres",
  password: "postgres",
  database: "sql_class_2_db",
});

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  if (existing.rows.length > 0) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashed = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users(name, email, password) VALUES($1, $2, $3)",
    [name, email, hashed]
  );

  res.json({ message: "User registered" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  if (result.rows.length === 0) {
    return res.status(400).json({ message: "Invalid email" });
  }

  const user = result.rows[0];

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const token = jwt.sign({ userId: user.id }, "SECRET_KEY");

  res.json({ token });
};