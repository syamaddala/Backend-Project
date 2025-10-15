// import db from "../config/db.js";

// export const getAllTasks = () => {
//   return db.promise().query("SELECT * FROM tasks");
// };

// export const getTaskById = (id) => {
//   return db.promise().query("SELECT * FROM tasks WHERE id = ?", [id]);
// };

// export const createTask = (title, description, status, assigned_to) => {
//   return db
//     .promise()
//     .query(
//       "INSERT INTO tasks (title, description, status, assigned_to) VALUES (?, ?, ?, ?)",
//       [title, description, status, assigned_to]
//     );
// };

// export const updateTask = (id, title, description, status, assigned_to) => {
//   return db
//     .promise()
//     .query(
//       "UPDATE tasks SET title=?, description=?, status=?, assigned_to=? WHERE id=?",
//       [title, description, status, assigned_to, id]
//     );
// };

// export const deleteTask = (id) => {
//   return db.promise().query("DELETE FROM tasks WHERE id=?", [id]);
// };
