// server/routes/clinicRoutes.js

const express = require('express');
const {
  getClinics,
  getClinicById,
  getClinicUsers,
  updateClinic,
  deleteClinic,
  updateClinicUserStatus,
  getClinicStorageInfo,
  clearCollection,
  exportCollectionData,
  getAllTenantsStorage,
} = require('../controllers/clinicController');

const router = express.Router();

// Specific routes first
router.get('/all-tenants-storage', getAllTenantsStorage);
router.get('/:id/storage/:collectionName/export', exportCollectionData);
router.delete('/:id/storage/:collectionName', clearCollection);
router.get('/:id/storage', getClinicStorageInfo);
router.get('/:id/users', getClinicUsers);
router.patch('/users/:userId/status', updateClinicUserStatus);

// Generic routes last
router.get('/', getClinics);
router.get('/:id', getClinicById);
router.patch('/:id', updateClinic);
router.delete('/:id', deleteClinic);

module.exports = router;