import Servicio from "../models/modelServicios.js";

export const obtenerServicios = async (req, resp) => {
    try {
        const servicios = await Servicio.find();

        resp.status(200).json({
            ok: true,
            msg: "Servicios obtenidos",
            servicios
        });
    } catch (error) {
        console.error("Error al obtener servicios:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        });
    }
};

export const obtenerServiciosPorId = async (req, resp) => {
    try {
        const servicio = await Servicio.findById(req.params.id);

        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            msg: "Servicio obtenido",
            servicio: servicio
        });

    } catch (error) {
        console.error("Error al obtener servicios:", error);
        resp.status(404).json({
            ok: false,
            msg: "Servicio no encontrado"
        });
    }
};;


export const crearServicio = async (req, resp) => {
    try {
        const { nombre, descripcion, empleados } = req.body; //desestructuramos las propiedades dadas en models

        const existe = await Servicio.findOne({ nombre }) //gestionamos si existe el producto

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

        const servicioActualizado = await Servicio.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!servicioActualizado) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            })
        }

        resp.status(200).json({
            ok: true,
            msg: "Servicio actualizado",
            servicio: servicioActualizado
        })
    } catch (error) {
        console.error("Error al actualizar servicio:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
};

export const borrarServicio = async (req, resp) => {
    try {
        const servicioBorrado = await Servicio.findByIdAndDelete(req.params.id);

        if (!servicioBorrado) {
            return resp.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            })
        }

        resp.status(200).json({
            ok: true,
            msg: "Servicio borrado"
        })
    } catch (error) {
        console.error("Error al borrar servicio:", error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor"
        })
    }
}





