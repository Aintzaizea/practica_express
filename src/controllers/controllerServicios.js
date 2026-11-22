export const obtenerServicios = async (req, resp) => {

    try {
        resp.status(200).json({
            ok: true,
            msg: "recibiendo"
        })

    } catch (error) {
        resp.status(500).json({
            ok: true,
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
            ok: true,
            msg: "Error de servidor"
        })
    }
};

export const crearServicio = async (req, resp) => {
    try {
        resp.status(200).json ({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor"
        })
    }
};

export const actualizarServicio = async (req, resp) => {
    try {
        resp.status(200).json ({
            ok: true,
            msg: "Recibiendo"
        })
    } catch (error) {
        resp.status(500).json ({
            ok: true,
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
        resp.status(500).json ({
            ok: true,
            msg: "Error de servidor"
        })
    }
}


  



