import mongoose from "mongoose";

const ProductoVendidoSchema = new mongoose.Schema({
  idProducto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "producto",
    required: true,
  },
  descripcion: { type: String, required: true },
  precioVenta: { type: Number, required: true },
  cantidad: { type: Number, required: true },
  subtotal: { type: Number, required: true },
});

const ventaSchema = new mongoose.Schema({
  total: { type: Number, required: true },
  iva: { type: Number, required: true },
  productosVenta: [ProductoVendidoSchema],
});
export default mongoose.model("Venta", ventaSchema);
