import { Schema, model } from "mongoose";
const servicioSchema = new Schema ({
    nombre: {
        type: String,
        required: true,
        unique: true,
    },
    descripcion: {
        type: String,
        required: true,
    },
    empleados: {
        type: Number,
        required: true,
    }
});

const Servicio = model("Servicio", servicioSchema)
export default Servicio