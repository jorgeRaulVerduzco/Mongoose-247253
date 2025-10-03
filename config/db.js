import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./variables.env" });

const config = {
  url: process.env.URL_MONGO,
  options: {},
};

export function conectar() {
  mongoose.connect(config.url, config.options);
}

export function desconectar() {
  mongoose.disconnect();
}
