export const obtenerProductos = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: true,
            msg: "Error en el servidor"
        })
    }
};

export const obtenerProductosPorId = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: true,
            msg: "Error en el servidor"
        })
    }
};

export const crearProducto = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: true,
            msg: "Error en el servidor"
        })
    }
};

export const editarProducto = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: true,
            msg: "Error en el servidor"
        })
    }
};

export const borrarProducto = async (req, resp) => {
    try {
        resp.status(200).json({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: true,
            msg: "Error en el servidor"
        })
    }
};