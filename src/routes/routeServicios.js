import express from "express"
import {actualizarServicio, borrarServicio, crearServicio, obtenerServicios, obtenerServiciosPorId} from "../controllers/controllerServicios.js";
const routeServicios = express.Router();

routeServicios.get("/servicios", obtenerServicios) 
routeServicios.get("/servicios/:id", obtenerServiciosPorId)
routeServicios.post("/servicios", crearServicio)
routeServicios.put("/servicios", actualizarServicio)
routeServicios.delete("/servicios", borrarServicio)




export default routeServicios