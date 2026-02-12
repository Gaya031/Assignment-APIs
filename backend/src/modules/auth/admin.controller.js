import pool from "../../config/db.js";

export const makeAdmin = async (req, res) => {
  const { email } = req.body;

  await pool.query("UPDATE users SET role='admin' WHERE email=$1", [email]);

  res.json({ message: "User promoted to admin" });
};
