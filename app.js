const express = require('express');
const database = require('./database');
const Rstudents = require('./routes/Rstudents');
const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.use('/api', Rstudents);

app.listen(3000, () => {
    console.log('Servidor iniciado en el puerto 3000');
});
