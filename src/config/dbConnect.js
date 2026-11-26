import mongoose from "mongoose";

export const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.URI)
        return console.log("Base de datos conectada");
        
    } catch (error) {
        throw "No se conecta"
    }
};
