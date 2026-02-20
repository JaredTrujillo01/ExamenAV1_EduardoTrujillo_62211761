const mongoose = require('mongoose');

const url = 'mongodb://localhost:27017/Examen1';

mongoose.connect(url);

const database = mongoose.connection;
database.on('error', console.error.bind(console, 'Error de conexión:'));
database.once('open', function callback() {
    console.log('Conexión exitosa');
});

module.exports = database;