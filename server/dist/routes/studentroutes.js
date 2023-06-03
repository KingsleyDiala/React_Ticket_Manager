import express from "express";
import { registerStudent, updateStudent, deleteStudent, getStudents, } from "../controllers/studentController.js";
import { protect } from "../middleware/authMiddleware.js";
const studentRoutes = express.Router();
studentRoutes.post("/", protect, registerStudent);
studentRoutes.route("/profile").get(protect, getStudents).put(protect, updateStudent).delete(protect, deleteStudent);
export default studentRoutes;
//# sourceMappingURL=studentRoutes.js.map