import { Schema, model } from "mongoose";
const productoSchema = new Schema ({
    nombre: {
        type: String,
        required: true,
        unique: true,
    },
    descripcion: {
        type: String,
        required: true,
    },
    stock: {
        type: Number,
        required: true,
    },
    precio: {
        type: Number,
        required: true,
    }
})

const Producto = model("Producto", productoSchema)
export default Producto