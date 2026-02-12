// Hardcoded credential
const password = "123456";

// SQL Injection example
function getUser(userId) {
  db.query("SELECT * FROM users WHERE id = " + userId);
}
