const express = require('express');
const router = express.Router();
const {
  getAllServices,
  getServiceById,
  createService,
  saveService,
  hireService,
  getSavedServices,
  getHiredServices
} = require('../controllers/serviceController');

router.get('/services', getAllServices);
router.get('/services/:id', getServiceById);
router.post('/services', createService);
router.post('/save', saveService);
router.post('/hire', hireService);
router.get('/saved', getSavedServices);
router.get('/hired', getHiredServices);

module.exports = router;
