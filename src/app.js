import express from "express"
import routeServicios from "./routes/routeServicios.js";
import routeProductos from "./routes/routeProductos.js";
const app = express();
const port = process.env.PORT || 3001;

app.use ("/", routeServicios)
app.use("/", routeProductos)


app.listen(port, () =>  {
    console.log(`Recibiendo llamada de ${port}`)
});