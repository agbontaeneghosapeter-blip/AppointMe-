const db = require("../../database/database");

function createAppointment(customerId, serviceId, providerId, date, time) {
    const result = db.prepare(`
        INSERT INTO appointments (customer_id, service_id, provider_id, appointment_date, appointment_time)
        VALUES (?, ?, ?, ?, ?)
    `).run(customerId, serviceId, providerId, date, time);

    return db.prepare("SELECT * FROM appointments WHERE id = ?").get(result.lastInsertRowid);
}

function getAllAppointments() {
    return db.prepare("SELECT * FROM appointments").all();
}

function updateAppointmentStatus(id, status) {
    const result = db.prepare(`
        UPDATE appointments
        SET status = ?
        WHERE id = ?
    `).run(status, id);
    return result.changes;
}

function updateProviderAppointmentStatus( id, providerId, status) {
    const result = db.prepare(`
        UPDATE appointments
        SET status = ?
        WHERE id = ? AND provider_id = ?
    `).run(status, id, providerId);
    return result.changes;
}

function getCustomerAppointments(customerId) {
    return db.prepare("SELECT * FROM appointments WHERE customer_id = ?").all(customerId);
}

function getProviderAppointments(providerId) {
    return db.prepare("SELECT * FROM appointments WHERE provider_id = ?").all(providerId);
}
module.exports = {
    createAppointment,
    getAllAppointments,
    updateAppointmentStatus,
    updateProviderAppointmentStatus,
    getCustomerAppointments,
    getProviderAppointments
};