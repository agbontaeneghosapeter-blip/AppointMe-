const express = require('express');
const router = express.Router();
const db = require('../../database/database');

router.get("/", (req, res) => {
    const services = db.prepare("SELECT * FROM services").all();

    res.status(200).json({
        success: true,
        count: services.length,
        data: services
    });
});

router.get("/:id", (req, res) => {
    const serviceId = Number(req.params.id);

    const service = db.prepare("SELECT * FROM services WHERE id = ?").get(serviceId);

    if (!service) {
        return res.status(404).json({
            success: false,
            message: "Service not found"
        });
    }

    res.status(200).json({
        success: true,
        data: service
    });
});

router.post("/", (req, res) => {
    const { name, description, price } = req.body;

    //check if all fields are provided
    if (!name || !description || !price === undefined) {
        return res.status(400).json({
            success: false,
            message: "Please provide name ,description and price"
        });
    }

    const result = db.prepare("INSERT INTO services (name, description, price) VALUES (?, ?, ?)").run(name, description, Number(price));

    const newService =  db.prepare("SELECT * FROM services WHERE id = ?").get(result.lastInsertRowid);
    //send the created service back 
    res.status(201).json({
        success: true,
        message: "Service created successfully",
        data: newService
    });
});

router.put("/:id", (req, res) => {
    const serviceId = Number(req.params.id);

    const service = db.prepare("SELECT * FROM services WHERE id = ?").get(serviceId
    );

    if (!service) {
        return res.status(404).json({
            success: false,
            message: "Service not found"
        });
    }

    const { name, description, price } = req.body;

    const updatedName = name ?? service.name;
    const updatedDescription = description ?? service.description;
    const updatedPrice = price ?? service.price;

    db.prepare("UPDATE services SET name = ?, description = ?, price = ? WHERE id = ?").run(updatedName, updatedDescription, Number(updatedPrice), serviceId);

    const updatedService = db.prepare("SELECT * FROM services WHERE id = ?").get(serviceId);

    res.status(200).json({
        success: true,
        message: "Service updated successfully",
        data: service
    });
});


router.delete("/:id", (req, res) => {
    const serviceId = Number(req.params.id);

    const service = db.prepare("SELECT * FROM services WHERE id = ?").get(serviceId
    );

    if (!service) {
        return res.status(404).json({
            success: false,
            message: "Service not found"
        });
    }

    db.prepare("DELETE FROM services WHERE id = ?").run(serviceId);

    res.status(200).json({
        success: true,
        message: "Service deleted successfully",
        data: service
    });
});

module.exports = router;