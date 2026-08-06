const db = require("../config/db");
const login = (req, res) => {

  const { email, password } = req.body;

  console.log("Email:", email);
  console.log("Password:", password);

  const sql = "SELECT * FROM employees WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, result) => {
    console.log("Result:", result);

    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }

    if (result.length > 0) {
      return res.json({
        success: true,
        user: result[0],
      });
    }

    return res.json({
      success: false,
      message: "Invalid Email or Password",
    });
  });
};

module.exports = { login };