const appiontmentModel = require("../models/appointmentModel");

function createAppointment(req, res) {
    try {
        const { customerId, serviceId, providerId, date, time } = req.body;

        if (!customerId || !serviceId || !providerId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "Please provide all appointment details"
            });
            
        }

        const appointment = appiontmentModel.createAppointment(customerId, serviceId, providerId, date, time);
        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            data: appointment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create appointment"
        });
    }
}

function getAllAppointments(req, res) {
    try {
        const appointments = appiontmentModel.getAllAppointments();
        res.status(200).json({
            success: true,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve appointments"
        });
    }
}

function updateAppointmentStatus(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment status"
            });
        }
        const providerId = req.user.id;
        
        const changes = appiontmentModel.updateProviderAppointmentStatus(id, providerId, status);
        
        if (changes === 0) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }
        res.status(200).json({
            success: true,
            message: `Appointment ${status} successfully`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update appointment status"
        });
    }
}

function getCustomerAppointments(req, res) {
    try {
        const customerId = req.user.id;
        const appointments = appiontmentModel.getCustomerAppointments(customerId);
        res.status(200).json({
            success: true,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve customer appointments"
        });
    }
}

function getProviderAppointments(req, res) {
    try {
        const providerId = req.user.id;
        const appointments = appiontmentModel.getProviderAppointments(providerId);
        res.status(200).json({
            success: true,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve provider appointments"
        });
    }
}


module.exports = {
    createAppointment,
    getAllAppointments,
    updateAppointmentStatus,
    getCustomerAppointments,
    getProviderAppointments
    
};
