const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointmentController");
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/" , appointmentController.createAppointment);
router.get("/", appointmentController.getAllAppointments);
router.get("/my-appointments", authenticateToken, authorizeRoles("customer"), appointmentController.getCustomerAppointments);
router.get("/provider", authenticateToken, authorizeRoles("provider"), appointmentController.getProviderAppointments);

router.put(
    "/:id/status",
    authenticateToken,
    authorizeRoles("provider"),
    appointmentController.updateAppointmentStatus
);

module.exports = router;