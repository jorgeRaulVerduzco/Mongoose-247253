import Venta from "../models/Venta.js";
class VentaDAO {
  constructor() {}

  async crearVenta(ventaData) {
    try {
      const venta = new Venta(ventaData);
      return await venta.save();
    } catch (error) {
      throw error;
    }
  }

  async agregarProductoAVenta(ventaId, productos) {
    try {
      const venta = await Venta.findById(ventaId);
      if (!venta) {
        throw new Error("Venta no encontrada");
      }
      venta.productosVenta.push(
        ...productos.map((producto) => ({
          idProducto: producto.idProducto,
          descripcion: producto.descripcion,
          precioVenta: producto.precioVenta,
          cantidad: producto.cantidad,
          subtotal: producto.subtotal,
        }))
      );
      return await venta.save();
    } catch (error) {
      throw error;
    }
  }
}

export default new VentaDAO();