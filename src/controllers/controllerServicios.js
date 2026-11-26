import Servicio from "../models/modelServicios.js";

export const obtenerServicios = async (req, resp) => {

    try {
        resp.status(200).json({
            ok: true,
            msg: "recibiendo"
        })

    } catch (error) {
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }

};

export const obtenerServiciosPorId = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};

export const crearServicio = async (req, resp) => {
    try {
        const { nombre, descripcion, empleados } = req.body; //desestructuramos las propiedades dadas en models

        const existe = await Servicio.findOne({nombre}) //gestionamos si existe el producto
                
        if (existe) { //si existe, devuelve ese error
            return resp.status(409).json({
                ok: false,
                msg: "Ya existe este servicio"
            })
        }
        const nuevoServicio = await Servicio.create({ nombre, descripcion, empleados });

        resp.status(201).json({
            ok: true,
            msg: "Servicio creado",

        });
    } catch (error) {

        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const actualizarServicio = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};

export const borrarServicio = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
}






