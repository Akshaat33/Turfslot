import { Router } from "express";
import { addBooking, cancelBooking, getBookings, getSlots } from "../controllers/bookingController.js";
import { checkLogin, checkOwner } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/slots", checkLogin, getSlots);
router.get("/", checkLogin, getBookings);
router.post("/", checkLogin, addBooking);
router.delete("/:id", checkLogin, checkOwner, cancelBooking);

export default router;
