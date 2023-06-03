import express from "express";
import { registerTicket, updateTicket, deleteTicket, getTickets, } from "../controllers/ticketController.js";
import { protect } from "../middleware/authMiddleware.js";
const ticketRoutes = express.Router();
ticketRoutes.post("/", protect, registerTicket);
ticketRoutes
    .route("/ticket")
    .get(protect, getTickets)
    .put(protect, updateTicket)
    .delete(protect, deleteTicket);
export default ticketRoutes;
//# sourceMappingURL=ticketRoutes.js.map