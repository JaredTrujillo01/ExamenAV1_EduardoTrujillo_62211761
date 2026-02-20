const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EstudianteSchema = new Schema({
    numerocuenta : { type: Number},
    nombre : { type: String},
    carrera : { type: String},
    seccion :  { type: Number},
}, {versionKey: false});

const Estudiante = mongoose.model('estudiantes', EstudianteSchema);

module.exports = Estudiante;