const express = require('express');
const { urlVersioning } = require('./../middleware/apiVersioning');
const demoRoutes = require('./demoRoute');
const authRoutes = require('./authRoute');
const postRoutes = require('./postRoute');
const router = express.Router();

router.use(urlVersioning('v1'));
router.use('/api/v1', demoRoutes);
router.use('/api/v1', authRoutes);
router.use('/api/v1', postRoutes);

module.exports = router;