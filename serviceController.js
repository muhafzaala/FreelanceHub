const { services } = require('../data/services');

// In-memory storage for saved and hired services
let savedServices = [];
let hiredServices = [];
let nextId = services.length + 1;

// GET /api/services
const getAllServices = (req, res) => {
  try {
    res.status(200).json({ success: true, data: services, count: services.length });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error fetching services' });
  }
};

// GET /api/services/:id
const getServiceById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid service ID' });
    }
    const service = services.find(s => s.id === id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    res.status(200).json({ success: true, data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error fetching service' });
  }
};

// POST /api/services (Bonus)
const createService = (req, res) => {
  try {
    const { title, category, description, price, rating, seller, deliveryDays, tags } = req.body;
    if (!title || !category || !description || !price || !seller) {
      return res.status(400).json({ success: false, message: 'Missing required fields: title, category, description, price, seller' });
    }
    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({ success: false, message: 'Price must be a positive number' });
    }
    const newService = {
      id: nextId++,
      title,
      category,
      description,
      price,
      rating: rating || 0,
      reviews: 0,
      seller,
      deliveryDays: deliveryDays || 7,
      tags: tags || [],
      image: 'custom'
    };
    services.push(newService);
    res.status(201).json({ success: true, data: newService, message: 'Service created successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error creating service' });
  }
};

// POST /api/save
const saveService = (req, res) => {
  try {
    const { serviceId } = req.body;
    if (!serviceId) {
      return res.status(400).json({ success: false, message: 'serviceId is required' });
    }
    const id = parseInt(serviceId);
    const service = services.find(s => s.id === id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    const alreadySaved = savedServices.find(s => s.id === id);
    if (alreadySaved) {
      return res.status(200).json({ success: true, message: 'Service already saved', data: service });
    }
    savedServices.push({ ...service, savedAt: new Date().toISOString() });
    res.status(200).json({ success: true, message: 'Service saved successfully', data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error saving service' });
  }
};

// POST /api/hire
const hireService = (req, res) => {
  try {
    const { serviceId } = req.body;
    if (!serviceId) {
      return res.status(400).json({ success: false, message: 'serviceId is required' });
    }
    const id = parseInt(serviceId);
    const service = services.find(s => s.id === id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    const alreadyHired = hiredServices.find(s => s.id === id);
    if (alreadyHired) {
      return res.status(200).json({ success: true, message: 'Service already hired', data: service });
    }
    hiredServices.push({ ...service, hiredAt: new Date().toISOString(), status: 'In Progress' });
    // Remove from saved if it was there
    savedServices = savedServices.filter(s => s.id !== id);
    res.status(200).json({ success: true, message: 'Service hired successfully', data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error hiring service' });
  }
};

// GET /api/saved
const getSavedServices = (req, res) => {
  try {
    res.status(200).json({ success: true, data: savedServices, count: savedServices.length });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error fetching saved services' });
  }
};

// GET /api/hired
const getHiredServices = (req, res) => {
  try {
    res.status(200).json({ success: true, data: hiredServices, count: hiredServices.length });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error fetching hired services' });
  }
};

module.exports = { getAllServices, getServiceById, createService, saveService, hireService, getSavedServices, getHiredServices };
