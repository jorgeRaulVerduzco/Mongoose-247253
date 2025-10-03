import Producto from "../models/producto.js";

class ProductoDao {
  constructor() {}

  async crearProducto(productData) {
    try {
      const producto = new Producto(productData);
      return await producto.save();
    } catch (error) {
      throw new Error("Error al crear el producto: " + error.message);
    }
  }

  async obtenerProductos() {
    return await Producto.find();
  }

  async obtenerProductoPorId(id) {
    return await Producto.findById(id);
  }

  async actualizarProductoPorId(id, productData) {
    return await Producto.findByIdAndUpdate(id, productData, { new: true });
  }

  async eliminarProductoPorId(id) {
    return await Producto.findByIdAndDelete(id);
  }
}

export default new ProductoDao();
