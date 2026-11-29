import express from "express"
import helmet from "helmet";
import routeServicios from "./routes/routeServicios.js";
import routeProductos from "./routes/routeProductos.js";
import { dbConnect } from "./config/dbConnect.js";
import "dotenv/config.js"
const app = express();
const port = process.env.PORT || 3001;

dbConnect()
    .then ((resp) => {
        console.log("Base de datos conectada")
    })
    .catch((error) => {
        console.log("No se conecta")
    })

app.use(express.urlencoded())
app.use(express.json())
app.use(helmet());
app.use ("/", routeServicios)
app.use("/", routeProductos)


app.listen(port, () =>  {
    console.log(`Recibiendo llamada de ${port}`)
});

