const estudiantecontroller = require('../controller/estudiantecontroller');
const express = require('express');
const router = express.Router();

router.post('/alumnos', estudiantecontroller.create);
router.get('/alumnos', estudiantecontroller.show);
router.put('/alumnos/:id', estudiantecontroller.update);
router.delete('/alumnos/:id', estudiantecontroller.deleted);

module.exports = router;