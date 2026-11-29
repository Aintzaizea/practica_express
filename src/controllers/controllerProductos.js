import Producto from "../models/modelProductos.js";

export const obtenerProductos = async (req, resp) => {
    try {
        const productos = await Producto.find();

        resp.status(200).json({
            ok: true,
            msg: "Productos obtenidos",
            productos: productos
        })
    } catch (error) {
        console.error("Error al obtener productos:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};

export const obtenerProductosPorId = async (req, resp) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            })
        }

        resp.status(200).json({
            ok: true,
            msg: "Producto obtenido",
            producto: producto
        })
    } catch (error) {
        console.error("Error al obtener producto:", error);
        resp.status(404).json({
            ok: false,
            msg: "Producto no encontrado"
        })
    }
};

export const crearProducto = async (req, resp) => {
    try {

        const { nombre, descripcion, stock, precio } = req.body;

        const existe = await Producto.findOne({ nombre })

        if (existe) {
            return resp.status(409).json({
                ok: false,
                msg: "Ya existe este producto"
            })
        }

        const nuevoProducto = await Producto.create({ nombre, descripcion, stock, precio });

        resp.status(201).json({
            ok: true,
            msg: "Producto creado",
            producto: nuevoProducto
        })
    } catch (error) {
        console.error("Error al crear producto:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};

export const editarProducto = async (req, resp) => {
    try {
        const productoActualizado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!productoActualizado) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            })
        }

        resp.status(200).json({
            ok: true,
            msg: "Producto actualizado",
            producto: productoActualizado
        })
    } catch (error) {
        console.error("Error al editar producto:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};

export const borrarProducto = async (req, resp) => {
    try {
        const productoBorrado = await Producto.findByIdAndDelete(req.params.id);

        if (!productoBorrado) {
            return resp.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            })
        }

        resp.status(200).json({
            ok: true,
            msg: "Producto borrado"
        })
    } catch (error) {
        console.error("Error al borrar producto:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};