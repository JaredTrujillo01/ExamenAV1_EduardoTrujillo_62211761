const estudiante = require('../model/Estudiante');

//Crear un nuevo estudiante
function create(req, res) {
    const st = new estudiante({
        numerocuenta: req.body.numerocuenta || '000000',
        nombre: req.body.nombre || 'Sin Nombre',
        carrera: req.body.carrera || 'No especificada',
        seccion: req.body.seccion || 'A',
    })
    st.save().then(data => {
        res.send(data);
    }).catch(err => { res.status(500).send({message: err.message || "Error al crear el estudiante"
        });
    });
}

//Mostrar todos los estudiantes
function show (req, res) {
    estudiante.find().then(estudiantes => {
        res.send(estudiantes);
    }).catch(err => { res.status(500).send({message: err.message || "Error al mostrar los estudiantes"
        });
    })
};

//Actualizar un estudiante
function update (req, res) {
    const id = req.params.id;
    const body = req.body || {};
    const updated = {
        numerocuenta: body.numerocuenta || '000000',
        nombre: body.nombre || 'Sin Nombre',
        carrera: body.carrera || 'No especificada',
        seccion: body.seccion || 'A',
    };
    estudiante.findByIdAndUpdate(id, updated, { new: true }).then(data => {
        if (!data) return res.status(404).send({ message: "Estudiante no encontrado" });
        res.send(data);
    }).catch(err => { res.status(500).send({message: err.message || "Error al actualizar el estudiante"
        });
    });
}
    
//Eliminar un estudiante
function deleted (req, res) {
    const id = req.params.id;
    estudiante.findByIdAndDelete(id).then(data => {
        if (!data) return res.status(404).send({ message: "Estudiante no encontrado" });
        res.send({ message: "Estudiante eliminado correctamente" });
    }).catch(err => { res.status(500).send({message: err.message || "Error al eliminar el estudiante"
        });
    });
}
        
module.exports = {
    create,
    show,
    update,
    deleted
}