const express = require('express');
const { urlVersioning } = require('./../middleware/apiVersioning');
const demoRoutes = require('./demoRoute');
const authRoutes = require('./authRoute');
const router = express.Router();

router.use(urlVersioning('v1'));
router.use('/api/v1', demoRoutes);
router.use('/api/v1', authRoutes);

module.exports = router;